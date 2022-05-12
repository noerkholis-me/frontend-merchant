import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import {
  Switch,
  IconButton,
  Grid,
  Button as ButtonMUI,
  Box,
  FormControl,
  Select,
  MenuItem,
} from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import {
  DeletePuplistSetupProps,
  getPuplistSetup,
  removePuplistSetup,
  PuplistSetupData,
} from "src/redux/puplistsetup";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";
import ConfirmationModal from "src/components/Modal/confirmation";
import { getStore } from "./getStore";
import { ListStoreData } from "src/redux/storelist";

const statusFilter = [
  {
    id: 1,
    label: "Aktif",
  },
  {
    id: 0,
    label: "Non Aktif",
  },
];

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<PuplistSetupData[]>([]);
  const [dataFirst, setDataFirst] = useState<PuplistSetupData[]>([]);
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [idUser, setIdUser] = useState(0);
  const [statusDel, setStatusDel] = useState("");
  const [status, setStatus] = useState("");
  const [openConfirmation, setOpenConfirmation] = useState(false);
  const [totalData, setTotalData] = useState(0);
  const [update, setUpdate] = useState(false);
  const [listStore, setListStore] = useState<ListStoreData[]>([]);

  const handleDeleteUser = (id: any) => {
    setIdUser(id);
    setOpenConfirmation(true);
  };

  const convertNamaStore = (id: number) => {
    let res =
      listStore && listStore.length
        ? listStore.find((element: any) => element.id === id)
        : null;
    return res ? res.store_name : "";
  };

  const columns = [
    {
      name: "Gambar Pup setup",
      selector: (row: any) => {
        return (
          <img
            style={{ width: "100px", height: "100px", margin: 5 }}
            src={row.image_pupoint_setup}
            className="pup-image"
            alt="image pup"
            loading="lazy"
          />
        );
      },
      sortable: true,
      center: true,
    },
    {
      name: "Toko",
      selector: (row: any) => convertNamaStore(row.store_id),
      sortable: true,
      center: true,
    },
    {
      name: "Action",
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
                console.log("EDIT ROW", row);
                navigate("/stores/pickup-point-setup/edit-pickup-point", {
                  state: { data: row, statusUrl: "edit", dataStore: listStore },
                });
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="search"
              color="warning"
              onClick={() => {
                console.log("VIEW ROW", row);
                navigate("/stores/pickup-point-setup/view-pickup-point", {
                  state: { data: row, status: "view", dataStore: listStore },
                });
              }}
            >
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => handleDeleteUser(row.id)}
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
    storeState: { Auth, Brand, StoreList },
  } = useRedux();

  const getAll = () => {
    let dataObject = {
      offset: offset - 1,
      limit: limit,
      filter: filter,
    };
    thunkDispatch(getPuplistSetup(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setData(res.data.data);
          setDataFirst(res.data.data);
          setTotalData(
            res.data && res.data.meta && res.data.meta.total
              ? res.data.meta.total
              : 0
          );
        }
      })
      .catch((err) => {
        console.error(err);
      });
    // if(Brand.data && Brand.data.data) setData(Brand.data.data)
    setLoading(false);
  };

  const handleDelete = () => {
    let dataDelete = {
      id: idUser,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(removePuplistSetup(dataDelete as DeletePuplistSetupProps))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setOpenConfirmation(!openConfirmation);
          setOpenModal(true);
          getAll();
          setStatusDel("success");
          setLoading(false);
        } else {
          setOpenConfirmation(!openConfirmation);
          setLoading(false);
          setOpenModal(true);
          setStatusDel("failed");
        }
      })
      .catch((err) => {
        setOpenConfirmation(!openConfirmation);
        setLoading(false);
        setStatusDel("failed");
        console.error(err);
      });
    setLoading(false);
  };

  const getAllStore = async () => {
    await getStore(Auth.data.access_token).then((res: any) => {
      if (res.status === 200) {
        setListStore(res.data.data);
      }
    });
  };

  useEffect(() => {
    getAll();
    getAllStore();
  }, []);

  useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  const Filter = (val: any) => {
    let res =
      val && dataFirst.length != 0
        ? dataFirst.filter((word: any) => word.store_id === val)
        : dataFirst;
    setData(res);
    setStatus(val);
  };

  return (
    <MerchantLayout>
      <ConfirmationModal
        title="Konfirmasi"
        titleStyle={{ fontWeight: "bold" }}
        description="Apakah anda yakin ingin menghapus Pickup Point Setup ini?"
        open={openConfirmation}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpenConfirmation(!openConfirmation)}
      ></ConfirmationModal>
      <PopUp
        open={openModal || update}
        handleClose={() => {
          setOpenModal(false);
          setStatusDel("");
          setUpdate(false);
        }}
      >
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          {update ? "Update Pickup Point Setup" : "Hapus Pickup Point Setup"}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusDel == "success" ? (
            `Sukses ${
              update ? "mengubah status" : "menghapus"
            } Pickup Point Setup`
          ) : Brand?.error?.response?.data?.message ? (
            <span>{Brand.error.response.data.message}</span>
          ) : (
            `Gagal ${
              update ? "mengubah status" : "menghapus"
            } Pickup Point Setup`
          )}
        </NormalText>
        <Box textAlign={"center"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            onClick={() => {
              setOpenModal(false);
              setStatusDel("");
              setUpdate(false);
            }}
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="error"
          >
            Ok
          </ButtonMUI>
        </Box>
      </PopUp>
      <Tables
        records={data}
        columns={columns}
        title="Daftar Pickup Point Setup"
        isSearch={true}
        addButton={true}
        titleAdd="Tambah Pickup Point Setup"
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        handleAddButton={() =>
          navigate("/stores/pickup-point-setup/add-pickup-point", {
            state: { data: null, statusUrl: "add", dataStore: listStore },
          })
        }
        progressPending={loading}
        paginationPerPage={limit}
        totalRow={totalData}
        onChangePage={(page) => setOffset(page)}
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setLimit(currentRowsPerPage)
        }
        filter={
          <div
            style={{
              flexDirection: "row",
              width: "100%",
              display: "flex",
              marginBottom: 10,
            }}
          >
            <NormalText
              textAlign="start"
              fontSize={"16px"}
              margin={"0 20px 20px 0"}
            >
              Filter Toko
            </NormalText>
            <FormControl sx={{ minWidth: 250 }}>
              <Select
                value={status}
                onChange={(e) => Filter(e.target.value)}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
                sx={{ height: 40 }}
              >
                <MenuItem value="">
                  <em>Pilih Toko</em>
                </MenuItem>
                {listStore &&
                  listStore.length !== 0 &&
                  listStore.map((value, index) => {
                    return (
                      <MenuItem value={value.id}>{value.store_name}</MenuItem>
                    );
                  })}
              </Select>
            </FormControl>
          </div>
        }
      />
    </MerchantLayout>
  );
};

export default UserListPage;
