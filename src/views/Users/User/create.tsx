import React, { useState, useEffect } from "react";
import { Stack } from "../../../components/styled/layout.styled";
import UserGroups from "../layout";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import styles from "./styles";
import {
  Box,
  Autocomplete,
  Button as ButtonMUI,
  TextField as TextFieldMUI,
  FormHelperText,
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import TextField from "src/components/Inputs/TextField";
// import { Button } from "src/components/styled/button.styled";
import { createUser, addUserData } from "src/redux/addUser";
import { getRole, RoleData } from "src/redux/role";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import { ListStoreData, getAllStore } from "src/redux/storelist";
import { createAssign, detailDataAccess } from "src/redux/storeAccess";
import { create } from "@mui/material/styles/createTransitions";

type ExampleData = {
  user: {
    id: any;
    full_name: any;
  };
  store: any[];
};

const AddUserPage = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState("");
  const [dataAdd, setDataAdd] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: {
      id: null,
      name: "",
      description: "",
    },
  });
  const [loading, setLoading] = useState(true);
  const [errorValidasi, setErrorValidasi] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
    store: "",
  });
  const [addUserStoreAccess, setAddUserStoreAccess] = useState(false);
  const [stores, setStores] = React.useState<ListStoreData[]>([]);
  const [dataAssignStores, setDataAssignStores] = React.useState<ExampleData>({
    user: {
      id: 0,
      full_name: "",
    },
    store: [],
  });

  const {
    thunkDispatch,
    storeState: { Auth, AddUser },
  } = useRedux();

  const fetchStores = () => {
    setLoading(true);
    thunkDispatch(getAllStore({ filter: "", limit: 100, offset: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setStores(res.data.data);
        }
      });
    setLoading(false);
  };

  useEffect(() => {
    thunkDispatch(getRole({ offset: 0, limit: 0, filter: "" }))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setRoles(res.data.data);
        }
      })
      .catch((err) => {
        setRoles([]);
        console.error(err);
      });
  }, []);

  useEffect(() => {
    fetchStores();
  }, []);

  const handleAddUser = () => {
    let dataObject = {
      first_name: dataAdd.firstName,
      last_name: dataAdd.lastName,
      email: dataAdd.email,
      role_id: dataAdd.role.id,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(createUser(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setLoading(false);
          // setOpenModal(true);
          //console.log(res.data.data.id);
          setDataAssignStores({
            ...dataAssignStores,
            user: {
              id: Number(res?.data?.data?.id),
              full_name: res?.data?.data?.full_name.toString(),
            },
          });
          setAddUserStoreAccess(true);
        } else {
          setLoading(false);
          setOpenModal(true);
          setStatusModal("failed");
        }
      })
      .catch((err) => {
        setLoading(false);
        setStatusModal("failed");
        setOpenModal(true);
        console.error(err);
      });
    console.log(AddUser);
    setLoading(false);
  };

  const handleValidate = () => {
    if (
      !dataAdd.firstName ||
      !dataAdd.lastName ||
      !dataAdd.email ||
      !dataAdd.role.name
    ) {
      const regex =
        /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
      setErrorValidasi({
        ...errorValidasi,
        firstName: !dataAdd.firstName ? "Nama depan wajib diisi" : "",
        lastName: !dataAdd.lastName ? "Nama belakang wajib diisi" : "",
        email: !dataAdd.email
          ? "Email wajib diisi"
          : regex.test(dataAdd.email) === false
          ? "Format data harus email (contoh : email@sandbox.co.id)"
          : "",
        role: !dataAdd.role.name ? "Role wajib diisi" : "",
      });
    } else if (dataAdd.firstName.length > 50 || dataAdd.lastName.length > 50) {
      setErrorValidasi({
        ...errorValidasi,
        firstName:
          dataAdd.firstName.length > 50 ? "Maks 50 karakter nama depan" : "",
        lastName:
          dataAdd.lastName.length > 50 ? "Maks 50 karakter nama belakang" : "",
        email: "",
        role: "",
      });
    } else {
      setErrorValidasi({
        ...errorValidasi,
        firstName: "",
        lastName: "",
        email: "",
        role: "",
      });
      handleAddUser();
    }
  };

  const handleSubmitAddStore = () => {
    if (!dataAssignStores.store || dataAssignStores.store.length === 0) {
      setErrorValidasi({ ...errorValidasi, store: "Toko wajib diisi" });
      return;
    }
    createAccess();
  };

  const createAccess = () => {
    let storeId: detailDataAccess[] = [];
    dataAssignStores.store && dataAssignStores.store.length !== 0
      ? dataAssignStores.store.map((item: any, i: number) =>
          storeId.push({ id: item.id })
        )
      : null;
    let dataCreate = {
      id_assign: "",
      data: {
        user_merchant_id:
          dataAssignStores.user && dataAssignStores.user.id
            ? dataAssignStores.user.id
            : "",
        store_id: storeId,
      },
    };
    thunkDispatch(createAssign(dataCreate))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setAddUserStoreAccess(false);
          setOpenModal(true);
          setStatusModal("success");
          //navigate("/users/list");
        } else {
          setOpenModal(true);
          setStatusModal("failed");
        }
      })
      .catch((err) => {
        setOpenModal(true);
        setStatusModal("failed");
        console.error(err);
      });
  };

  return (
    <MerchantLayout>
      <PopUp open={openModal} handleClose={() => setOpenModal(!openModal)}>
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          {statusModal === "success" ? "Sukses" : "Gagal"}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusModal === "success" ? (
            <span>
              Mohon periksa email anda <br /> untuk aktivasi
            </span>
          ) : AddUser?.error?.response?.data?.message ? (
            <span>{AddUser.error.response.data.message}</span>
          ) : (
            <span>
              Gagal menambah pengguna, <br /> Mohon periksa kembali data anda
            </span>
          )}
        </NormalText>
        <Box textAlign={"center"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            onClick={() =>
              statusModal === "success"
                ? navigate("/users/list")
                : setOpenModal(!openModal)
            }
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="error"
          >
            Oke
          </ButtonMUI>
        </Box>
      </PopUp>
      <PopUp open={addUserStoreAccess} handleClose={() => {}}>
        <Box sx={{ width: "800px" }}>
          <NormalText style={{ fontWeight: "bold", fontSize: "20px" }}>
            Tambah Akses Toko
          </NormalText>
          <NormalText
            textAlign="left"
            margin={"20px 0 5px 0"}
            fontSize={"14px"}
          >
            Pilih Toko *
          </NormalText>
          <>
            <Autocomplete
              id="combo-box-demo"
              multiple={true}
              options={stores}
              getOptionLabel={(option) => option.store_name || ""}
              defaultValue={dataAssignStores?.store}
              onChange={(event: any, value: any) =>
                setDataAssignStores({
                  ...dataAssignStores,
                  store: value,
                })
              }
              sx={{ width: "100%" }}
              renderInput={(params) => (
                <TextFieldMUI
                  {...params}
                  style={{ fontSize: 14 }}
                  size="small"
                  placeholder="Silahkan pilih toko anda"
                  value={dataAssignStores?.store}
                />
              )}
            />
            <FormHelperText style={{ color: "#f12147" }}>
              {errorValidasi.store}
            </FormHelperText>
          </>
          <Box textAlign={"start"} margin={"20px 0 0 0 "}>
            <ButtonMUI
              variant="contained"
              onClick={() => {
                handleSubmitAddStore();
              }}
              sx={{ width: 100, height: 40 }}
            >
              Simpan
            </ButtonMUI>
          </Box>
        </Box>
      </PopUp>
      <UserGroups tabActive={0}>
        <Stack direction="column">
          <Box sx={styles.boxStyled}>
            <NormalText
              textAlign="start"
              fontWeight={"bold"}
              fontSize={"18px"}
              margin={"0 0 20px 0"}
            >
              Tambah Pengguna Baru
            </NormalText>
            <form>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Nama Depan *
              </NormalText>
              <TextField
                type={"text"}
                style={{ height: 45 }}
                value={dataAdd.firstName}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    firstName: event.target.value,
                  })
                }
                validationType={errorValidasi.firstName ? "ERROR" : ""}
                validationText={errorValidasi.firstName}
                placeholder="Masukkan nama depan"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Nama Belakang *
              </NormalText>
              <TextField
                type={"text"}
                style={{ height: 45 }}
                value={dataAdd.lastName}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    lastName: event.target.value,
                  })
                }
                validationType={errorValidasi.lastName ? "ERROR" : ""}
                validationText={errorValidasi.lastName}
                placeholder="Masukkan nama belakang"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Email *
              </NormalText>
              <TextField
                type={"email"}
                value={dataAdd.email}
                style={{ height: 45 }}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    email: event.target.value,
                  })
                }
                validationType={errorValidasi.email ? "ERROR" : ""}
                validationText={errorValidasi.email}
                placeholder="Masukkan email"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Role *
              </NormalText>
              <Autocomplete
                id="combo-box-demo"
                // options={top100Films}
                options={roles}
                getOptionLabel={(option) => option.name || ""}
                onChange={(event: any, value: any) =>
                  setDataAdd({
                    ...dataAdd,
                    role: value,
                  })
                }
                sx={{ width: "100%" }}
                renderInput={(params) => (
                  <TextFieldMUI
                    {...params}
                    style={{ fontSize: 14 }}
                    size="small"
                    placeholder="Masukkan role"
                    value={dataAdd.role}
                  />
                )}
              />
              <FormHelperText style={{ color: "#f12147" }}>
                {errorValidasi.role}
              </FormHelperText>
              <Box textAlign={"start"} margin={"20px 0 0 0 "}>
                {/* <Button
                  variant={"danger"}
                  margin={"0 10px 0 0"}
                  onClick={() => navigate("/users/list")}
                >
                  CANCEL
                </Button> */}
                <ButtonMUI
                  variant="contained"
                  onClick={() => navigate("/users/list")}
                  sx={{ width: 100, height: 40, marginRight: 3 }}
                  color="error"
                >
                  Batal
                </ButtonMUI>
                <ButtonMUI
                  variant="contained"
                  onClick={() => handleValidate()}
                  sx={{ width: 100, height: 40 }}
                >
                  Simpan
                </ButtonMUI>
                {/* <Button variant={"primary"} onClick={() => (handleValidate())}>
                  Save
                </Button> */}
              </Box>
            </form>
          </Box>
        </Stack>
      </UserGroups>
    </MerchantLayout>
  );
};

export default AddUserPage;
