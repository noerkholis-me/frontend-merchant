import React, { useState, useEffect } from "react";
import { Stack } from "../../../../components/styled/layout.styled";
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

const ProfilPage = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState("");
  const [dataAdd, setDataAdd] = useState({
    name: "",
    merchantUrl: "",
    email: "",
    telepon: "",
    alamat: "",
    kodePos: "",
    provinsi: {
      id: null,
      name: "",
      description: "",
    },
    kota: {
      id: null,
      name: "",
      description: "",
    },
    kecamatan: {
      id: null,
      name: "",
      description: "",
    },
  });
  const [loading, setLoading] = useState(true);
  const [errorValidasi, setErrorValidasi] = useState({
    name: "",
    merchantUrl: "",
    email: "",
    telepon: "",
    alamat: "",
    provinsi: "",
    kota: "",
    kecamatan: "",
    kodePos: "",
  });

  const {
    thunkDispatch,
    storeState: { Auth, Role, AddUser },
  } = useRedux();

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

  const handleAddUser = () => {
    let dataObject = {
      first_name: dataAdd.name,
      last_name: dataAdd.telepon,
      email: dataAdd.email,
      role_id: dataAdd.provinsi.id,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(createUser(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setLoading(false);
          setOpenModal(true);
          setStatusModal("success");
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
      !dataAdd.name ||
      !dataAdd.merchantUrl ||
      !dataAdd.email ||
      !dataAdd.telepon ||
      !dataAdd.alamat ||
      !dataAdd.provinsi.name ||
      !dataAdd.kota.name ||
      !dataAdd.kecamatan.name ||
      !dataAdd.kodePos
    ) {
      const regex =
        /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
      setErrorValidasi({
        ...errorValidasi,
        name: !dataAdd.name ? "Nama wajib diisi" : "",
        merchantUrl: !dataAdd.merchantUrl ? "Merchant URL wajib diisi" : "",
        email: !dataAdd.email
          ? "Email wajib diisi"
          : regex.test(dataAdd.email) === false
          ? "Format data harus email (contoh : email@sandbox.co.id)"
          : "",
        telepon: !dataAdd.telepon ? "Telepon wajib diisi" : "",
        alamat: !dataAdd.alamat ? "Alamat wajib diisi" : "",
        provinsi: !dataAdd.provinsi.name ? "Provinsi wajib diisi" : "",
        kota: !dataAdd.kota.name ? "kota/kabupaten wajib diisi" : "",
        kecamatan: !dataAdd.kecamatan.name ? "kecamatan wajib diisi" : "",
        kodePos: !dataAdd.kodePos ? "Kode Pos wajib diisi" : "",
      });
    } else {
      setErrorValidasi({
        ...errorValidasi,
        name: "",
        merchantUrl: "",
        email: "",
        telepon: "",
        alamat: "",
        provinsi: "",
        kota: "",
        kecamatan: "",
        kodePos: "",
      });
      handleAddUser();
    }
  };

  return (
    <MerchantLayout>
      <UserGroups tabActive={0}>
        <Stack direction="column">
          <Box sx={styles.boxStyled}>
            <NormalText
              textAlign="start"
              fontWeight={"bold"}
              fontSize={"18px"}
              margin={"0 0 20px 0"}
            >
              Profil Merchant
            </NormalText>
            <form>
              <NormalText
                textAlign="start"
                fontWeight={"bold"}
                fontSize={"15px"}
                margin={"10px 0 20px 0"}
              >
                Informasi Akun
              </NormalText>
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
                placeholder="Masukkan email anda"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Nama *
              </NormalText>
              <TextField
                type={"text"}
                style={{ height: 45 }}
                value={dataAdd.name}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    name: event.target.value,
                  })
                }
                validationType={errorValidasi.name ? "ERROR" : ""}
                validationText={errorValidasi.name}
                placeholder="Masukkan nama anda "
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Merchant URL *
              </NormalText>
              <TextField
                type={"text"}
                style={{ height: 45 }}
                value={dataAdd.merchantUrl}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    merchantUrl: event.target.value,
                  })
                }
                validationType={errorValidasi.merchantUrl ? "ERROR" : ""}
                validationText={errorValidasi.merchantUrl}
                placeholder="Masukkan merchant URL anda"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Telepon *
              </NormalText>
              <TextField
                type={"tel"}
                value={dataAdd.telepon}
                style={{ height: 45 }}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    telepon: event.target.value,
                  })
                }
                validationType={errorValidasi.telepon ? "ERROR" : ""}
                validationText={errorValidasi.telepon}
                placeholder="Masukkan telepon anda"
              />
              <NormalText
                textAlign="start"
                fontWeight={"bold"}
                fontSize={"15px"}
                margin={"10px 0 20px 0"}
              >
                Informasi Perusahaan
              </NormalText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Alamat *
              </NormalText>
              <TextField
                type={"text"}
                value={dataAdd.alamat}
                style={{ height: 45 }}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    alamat: event.target.value,
                  })
                }
                validationType={errorValidasi.alamat ? "ERROR" : ""}
                validationText={errorValidasi.alamat}
                placeholder="Masukkan alamat anda"
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Provinsi *
              </NormalText>
              <Autocomplete
                id="combo-box-demo"
                // options={top100Films}
                options={roles}
                getOptionLabel={(option) => option.name || ""}
                onChange={(event: any, value: any) =>
                  setDataAdd({
                    ...dataAdd,
                    provinsi: value,
                  })
                }
                sx={{ width: "100%" }}
                renderInput={(params) => (
                  <TextFieldMUI
                    {...params}
                    style={{ fontSize: 14 }}
                    size="small"
                    placeholder="Masukkan provinsi anda"
                    value={dataAdd.provinsi}
                  />
                )}
              />
              <FormHelperText style={{ color: "#f12147" }}>
                {errorValidasi.provinsi}
              </FormHelperText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Kota/Kabupaten *
              </NormalText>
              <Autocomplete
                id="combo-box-demo"
                // options={top100Films}
                options={roles}
                getOptionLabel={(option) => option.name || ""}
                onChange={(event: any, value: any) =>
                  setDataAdd({
                    ...dataAdd,
                    kota: value,
                  })
                }
                sx={{ width: "100%" }}
                renderInput={(params) => (
                  <TextFieldMUI
                    {...params}
                    style={{ fontSize: 14 }}
                    size="small"
                    placeholder="Masukkan kota/kabupaten anda"
                    value={dataAdd.kota}
                  />
                )}
              />
              <FormHelperText style={{ color: "#f12147" }}>
                {errorValidasi.kota}
              </FormHelperText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Kecamatan *
              </NormalText>
              <Autocomplete
                id="combo-box-demo"
                // options={top100Films}
                options={roles}
                getOptionLabel={(option) => option.name || ""}
                onChange={(event: any, value: any) =>
                  setDataAdd({
                    ...dataAdd,
                    kecamatan: value,
                  })
                }
                sx={{ width: "100%" }}
                renderInput={(params) => (
                  <TextFieldMUI
                    {...params}
                    style={{ fontSize: 14 }}
                    size="small"
                    placeholder="Masukkan kecamatan anda"
                    value={dataAdd.kecamatan}
                  />
                )}
              />
              <FormHelperText style={{ color: "#f12147" }}>
                {errorValidasi.kecamatan}
              </FormHelperText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Kode Pos *
              </NormalText>
              <TextField
                type={"text"}
                value={dataAdd.kodePos}
                style={{ height: 45 }}
                onChange={(event: any) =>
                  setDataAdd({
                    ...dataAdd,
                    kodePos: event.target.value,
                  })
                }
                validationType={errorValidasi.kodePos ? "ERROR" : ""}
                validationText={errorValidasi.kodePos}
                placeholder="Masukkan kode pos anda"
              />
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

export default ProfilPage;
