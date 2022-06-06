import React, { useState } from "react";
import {
  Grid,
  IconButton,
  Box,
  Autocomplete,
  Button as ButtonMUI,
  TextField as TextFieldMUI,
  FormHelperText,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import UserGroups from "../layout";
import Tables from "src/components/Table/tableData";
import { records } from "./dummy";
import { Delete, Edit, Search } from "@mui/icons-material";
import Confirmation from "src/components/Modal/confirmation";
import Modal from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";
import { getList, StoreAccessProps } from "src/redux/storeAccess";
import useRedux from "src/redux/useRedux";

const StoreAccessPage = () => {
  const navigate = useNavigate();
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [totalData, setTotalData] = useState(0);
  const [dataList, setDataList] = useState<StoreAccessProps[]>();
  const [statusModal, setStatusModal] = useState("");
  const [addUser, setAddUser] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editUser, setEditUser] = useState(false);
  const [deleteUser, setDeleteUser] = useState(false);
  const [idUser, setIdUser] = useState("");
  const [viewUser, setViewUser] = useState(false);
  const [errorValidasi, setErrorValidasi] = useState({
    user: "",
    store: "",
  });
  const [data, setData] = useState({
    user: "",
    store: "",
  });

  const columns = [
    {
      name: "Nama",
      selector: (row: any) => row.name,
      sortable: true,
      center: true,
    },
    {
      name: "Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
      center: true,
    },
    {
      name: "Aksi",
      center: true,
      cell: (row: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton
              aria-label="edit"
              color="primary"
              onClick={() => {
                setData({ ...data, user: row.name, store: row.store_name });
                setEditUser(true);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="search"
              color="warning"
              onClick={() => {
                setData({ ...data, user: row.name, store: row.store_name });
                setViewUser(true);
              }}
            >
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => {
                setIdUser("");
                setDeleteUser(true);
              }}
            >
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const {
    thunkDispatch,
    storeState: { Auth, Role },
  } = useRedux();

  const getAll = () => {
    thunkDispatch(
      getList({
        filter: filter,
        limit: limit,
        offset: offset,
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setDataList(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
    setLoading(false);
  };

  React.useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  const handleCloseModal = () => {
    setStatusModal("");
    setAddUser(false);
    setEditUser(false);
    setDeleteUser(false);
    setIdUser("");
    setViewUser(false);
  };

  return (
    <MerchantLayout>
      <Confirmation
        handleConfirm={() => {
          handleCloseModal();
        }}
        open={deleteUser}
        handleClose={() => {
          handleCloseModal();
        }}
        hasCancel={deleteUser ? true : false}
        title={
          deleteUser
            ? "Konfirmasi"
            : statusModal === "success"
            ? "Sukses"
            : "Gagal"
        }
        description={
          deleteUser
            ? "Apakah kamu yakin menghapus akses toko ini?"
            : statusModal === "success"
            ? "Berhasil menyimpan data pengguna"
            : "Gagal menyimpan data, silahkan periksa kembali data anda"
        }
      ></Confirmation>
      <Modal
        handleClose={() => handleCloseModal()}
        open={addUser || editUser || viewUser}
      >
        <Box sx={{ width: "800px" }}>
          <NormalText style={{ fontWeight: "bold", fontSize: "20px" }}>
            {editUser
              ? "Ubah Akses Toko"
              : viewUser
              ? "Detail Akses Toko"
              : "Tambah Akses Toko"}
          </NormalText>
          <form>
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Pilih Pengguna *
            </NormalText>
            {viewUser ? (
              <NormalText
                textAlign="left"
                fontSize={"16px"}
                fontWeight={"bold"}
              >
                {data.user}
              </NormalText>
            ) : (
              <>
                <Autocomplete
                  id="combo-box-demo"
                  // options={top100Films}
                  options={[]}
                  // getOptionLabel={(option) => option.name || ""}
                  // onChange={(event: any, value: any) =>
                  //   setDataAdd({
                  //     ...dataAdd,
                  //     role: value,
                  //   })
                  // }
                  sx={{ width: "100%" }}
                  renderInput={(params) => (
                    <TextFieldMUI
                      {...params}
                      style={{ fontSize: 14 }}
                      size="small"
                      placeholder="Silahkan pilih pengguna anda"
                      value={data.user}
                    />
                  )}
                />
                <FormHelperText style={{ color: "#f12147" }}>
                  {errorValidasi.user}
                </FormHelperText>
              </>
            )}
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Pilih Toko *
            </NormalText>
            {viewUser ? (
              <NormalText
                textAlign="left"
                fontSize={"16px"}
                fontWeight={"bold"}
              >
                {data.store}
              </NormalText>
            ) : (
              <>
                <Autocomplete
                  id="combo-box-demo"
                  // options={top100Films}
                  options={[]}
                  // getOptionLabel={(option) => option.name || ""}
                  // onChange={(event: any, value: any) =>
                  //   setDataAdd({
                  //     ...dataAdd,
                  //     role: value,
                  //   })
                  // }
                  sx={{ width: "100%" }}
                  renderInput={(params) => (
                    <TextFieldMUI
                      {...params}
                      style={{ fontSize: 14 }}
                      size="small"
                      placeholder="Silahkan pilih toko anda"
                      value={data.store}
                    />
                  )}
                />
                <FormHelperText style={{ color: "#f12147" }}>
                  {errorValidasi.store}
                </FormHelperText>
              </>
            )}
            {viewUser ? (
              <ButtonMUI
                variant="contained"
                onClick={() => handleCloseModal()}
                sx={{
                  width: 100,
                  height: 40,
                  marginRight: 3,
                  marginTop: "20px",
                }}
              >
                Oke
              </ButtonMUI>
            ) : (
              <Box textAlign={"start"} margin={"20px 0 0 0 "}>
                <ButtonMUI
                  variant="contained"
                  onClick={() => handleCloseModal()}
                  sx={{ width: 100, height: 40, marginRight: 3 }}
                  color="error"
                >
                  Batal
                </ButtonMUI>
                <ButtonMUI
                  variant="contained"
                  // onClick={() => handleValidate()}
                  sx={{ width: 100, height: 40 }}
                >
                  Simpan
                </ButtonMUI>
              </Box>
            )}
          </form>
        </Box>
      </Modal>
      <UserGroups tabActive={2}>
        <Tables
          records={dataList}
          columns={columns}
          title="Daftar Akses Toko"
          isSearch={true}
          addButton={true}
          titleAdd="Tambah Pengguna"
          onChangeSearch={(e) => setFilter(e.target.value)}
          valueSearch={filter}
          handleAddButton={() => setAddUser(true)}
          progressPending={loading}
          paginationPerPage={limit}
          totalRow={totalData}
          onChangePage={(page) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </UserGroups>
    </MerchantLayout>
  );
};

export default StoreAccessPage;
