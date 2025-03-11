import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import {
  IconButton,
  Grid,
  Stack,
  Dialog,
  DialogProps,
  Radio,
  RadioGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
  Card,
  Tooltip,
} from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import ConfirmationModal from "src/components/Modal/confirmation";
import useRedux from "src/redux/useRedux";
import {
  getAllStore,
  removeStore,
  StoreResponseProps,
} from "src/redux/storelist";
import checkPermission from "src/helper/checkPermission";
import { toast } from "react-toastify";

import { Box, InputBase, Tab, Tabs } from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Button } from "src/components/styled/button.styled";
import { NormalText } from "src/components/styled/text.styled";
import ListStore from "./listStore";
import ListGroup from "./listGroupStore";

const SearchBox = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "5px",
  border: "1px solid #e6e6e6",
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "25%",
  marginTop: "10px",
  [theme.breakpoints.down("sm")]: {
    marginTop: "10px",
    maxWidth: "unset",
    width: "100%",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    fontSize: "14px",
    padding: theme.spacing(1, 1, 1, 1),
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.down("sm")]: {
      maxWidth: "unset",
      width: "100%",
    },
  },
}));

const StoreList = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [stores, setStores] = React.useState({} as StoreResponseProps);
  const [deleteId, setDeleteId] = React.useState(0);
  const [tabActive, setTabActive] = React.useState("store");

  const columns = [
    {
      name: "Nama Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
    },
    {
      name: "Kode Toko",
      selector: (row: any) => row.store_code,
      sortable: true,
    },
    {
      name: "Alamat",
      selector: (row: any) => row.address,
      sortable: true,
      width: "15vw",
    },
    {
      name: "Kota",
      selector: (row: any) => row.city.city_name,
      sortable: true,
    },
    {
      name: "No. Telepon",
      selector: (row: any) => row.store_phone,
      sortable: true,
    },
    {
      name: "Aksi",
      center: true,
      cell: (item: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {checkPermission("Store", "is_edit") && (
              <Tooltip title="Edit" placement="top">
                <IconButton
                  aria-label="edit"
                  color="primary"
                  onClick={() => navigate(`/stores/store/${item.id}/update`)}
                >
                  <Edit />
                </IconButton>
              </Tooltip>
            )}
              <Tooltip title="Detail" placement="top">
                <IconButton
                  aria-label="edit"
                  color="warning"
                  onClick={() => navigate(`/stores/store/view/${item.id}`)}
                >
                  <Search />
                </IconButton>
              </Tooltip>
            {checkPermission("Store", "is_delete") && (
              <Tooltip title="Delete" placement="top">
                <IconButton
                  aria-label="delete"
                  color="error"
                  onClick={() => {
                    setDeleteId(item.id);
                    setOpen(!open);
                  }}
                >
                  <Delete />
                </IconButton>
              </Tooltip>
            )}
          </Grid>
        );
      },
    },
  ];

  const columnsGroup = [
    {
      name: "Nama Group",
      selector: (row: any) => row.group_name,
      sortable: true,
    },
    {
      name: "Kode Group",
      selector: (row: any) => row.group_code,
      sortable: true,
    },
    {
      name: "Jumlah Anggota",
      selector: (row: any) => row.group_member_total,
      sortable: true,
    },
    {
      name: "Aksi",
      center: true,
      cell: (item: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {checkPermission("Store", "is_edit") && (
              <IconButton
                aria-label="edit"
                color="primary"
                onClick={() => {
                  navigate("/stores/store/updateformgroup");
                }}
              >
                <Edit />
              </IconButton>
            )}
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() => {
                navigate("/stores/store/viewgroup");
              }}
            >
              <Search />
            </IconButton>
            {checkPermission("Store", "is_delete") && (
              <IconButton
                aria-label="delete"
                color="error"
                onClick={() => {
                  // setDeleteId(item.id);
                  // setOpen(!open);
                }}
              >
                <Delete />
              </IconButton>
            )}
          </Grid>
        );
      },
    },
  ];

  const dataGroup = [
    {
      group_name: "Perkumpulan Warung Nasi Goreng",
      group_code: "829syk0",
      group_member_total: 11,
    },
    {
      group_name: "Perkumpulan Warung Nasi Kuning",
      group_code: "829syX0",
      group_member_total: 12,
    },
    {
      group_name: "Perkumpulan Warung Nasi Uduk",
      group_code: "829syq0",
      group_member_total: 13,
    },
    {
      group_name: "Perkumpulan Warung Nasi Kuning",
      group_code: "829sbX0",
      group_member_total: 15,
    },
  ];

  const fetchStores = () => {
    setLoading(true);
    thunkDispatch(
      getAllStore({ filter: filter, limit: rowsPerPage, offset: page - 1 })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setLoading(false);
          setStores(res.data);
        }
      });
  };

  const handleDelete = () => {
    thunkDispatch(removeStore(deleteId))
      .unwrap()
      .then((res) => {
        if (res && res.status === "error") {
          toast.warning(res.error.response.data.message);
        } else {
          toast.success("Berhasil menghapus toko");
        }
        setOpen(false);
        fetchStores();
      });
  };

  React.useEffect(() => {
    fetchStores();
  }, [rowsPerPage, filter, page]);

  return (
    <MerchantLayout>
      <ConfirmationModal
        open={open}
        description={"Yakin ingin menghapus toko ini?"}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpen(!open)}
      />

      {/* <Dialog
        fullWidth={fullWidth}
        maxWidth={maxWidth}
        open={qrSettingOpen}
        onClose={() => setQrSettingOpen(false)}
      >
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          position={"relative"}
          width={"100%"}
          sx={{ borderBottom: "1px solid #cccccc" }}
        >
          <NormalText
            fontWeight="700"
            style={{
              position: "absolute",
              top: "20%",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            Setting QR Multi Toko
          </NormalText>
          <IconButton
            aria-label="close"
            sx={{ color: "#000000" }}
            onClick={() => setQrSettingOpen(false)}
          >
            <CloseIcon />
          </IconButton>
        </Stack>
        <Stack direction={"column"} paddingX={3}>
          <NormalText fontSize={"12px"} margin="25px 0 5px 0">
            Apakah toko Anda terdapat di alamat yang berbeda?
          </NormalText>
          <FormControl>
            <RadioGroup
              row
              aria-labelledby="demo-radio-buttons-group-label"
              value={payloadQrSetting.address_type}
              name="address_type"
              onChange={(e: any) => {
                setPayloadQrSetting({
                  ...payloadQrSetting,
                  address_type: e.target.value,
                });
              }}
            >
              <FormControlLabel
                value="satu"
                control={
                  <Radio
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: 14,
                      },
                    }}
                  />
                }
                label={<NormalText fontSize="12px">Satu Alamat</NormalText>}
              />
              <FormControlLabel
                value="beda"
                control={
                  <Radio
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: 14,
                      },
                    }}
                  />
                }
                label={<NormalText fontSize="12px">Berbeda - beda</NormalText>}
              />
            </RadioGroup>
          </FormControl>

          <TextField
            label={"Alamat"}
            isRequired={payloadQrSetting.address_type === "satu"}
            disabled={payloadQrSetting.address_type === "beda"}
          ></TextField>

          <TextField
            label={"Nomor Telepon"}
            isRequired={payloadQrSetting.address_type === "satu"}
            disabled={payloadQrSetting.address_type === "beda"}
          ></TextField>

          <TextField
            label={"URL Google Map"}
            isRequired={payloadQrSetting.address_type === "satu"}
            disabled={payloadQrSetting.address_type === "beda"}
          ></TextField>

          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label={"Latitude"}
                isRequired={payloadQrSetting.address_type === "satu"}
                disabled={payloadQrSetting.address_type === "beda"}
                // validationText={
                //   // isSubmit && !payload.store_name
                //   //   ? "Nama toko wajib diisi"
                //   //   : isSubmit && payload.store_name.length > 32
                //   //   ? "Maksimal karakter untuk nama toko 32 karakter"
                //   //   : ""
                // }
                // validationType={
                //   (isSubmit && !payload.store_name) ||
                //   (isSubmit && payload.store_name.length > 32)
                //     ? "ERROR"
                //     : ""
                // }
                // value={payload.store_name}
                // onChange={(e: any) => {
                //   setPayload({ ...payload, store_name: e.target.value });
                // }}
              ></TextField>
            </Grid>
            <Grid item xs={6}>
              <TextField
                label={"Longitude"}
                isRequired={payloadQrSetting.address_type === "satu"}
                disabled={payloadQrSetting.address_type === "beda"}
                // validationText={
                //   // isSubmit && !payload.store_name
                //   //   ? "Nama toko wajib diisi"
                //   //   : isSubmit && payload.store_name.length > 32
                //   //   ? "Maksimal karakter untuk nama toko 32 karakter"
                //   //   : ""
                // }
                // validationType={
                //   (isSubmit && !payload.store_name) ||
                //   (isSubmit && payload.store_name.length > 32)
                //     ? "ERROR"
                //     : ""
                // }
                // value={payload.store_name}
                // onChange={(e: any) => {
                //   setPayload({ ...payload, store_name: e.target.value });
                // }}
              ></TextField>
            </Grid>
          </Grid>
        </Stack>
        <Stack
          direction={"row"}
          paddingX={3}
          paddingY={2}
          justifyContent={"flex-end"}
        >
          <Button variant="contained" color="error">
            Kembali
          </Button>
          <Button variant="contained" color="primary">
            Simpan
          </Button>
          <Button variant="danger">Kembali</Button>
          <Button variant="primary" className="ml-2">
            Simpan
          </Button>
        </Stack>
      </Dialog> */}

      <Card sx={{ padding: "2%" }}>
        <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
          Daftar Toko & Daftar Group Toko
        </NormalText>

        <Box
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            position: "relative",
            margin: "0 0 2% 0",
          }}
        >
          <Tabs
            value={tabActive}
            onChange={() => {}}
            aria-label="basic tabs example"
          >
            <Tab
              sx={{ textTransform: "none" }}
              label="Daftar Toko"
              value="store"
              onClick={() => setTabActive("store")}
            />
            <Tab
              sx={{ textTransform: "none" }}
              label="Daftar Group"
              value="group"
              onClick={() => setTabActive("group")}
            />
          </Tabs>

          <Stack
            direction={"row"}
            sx={{ top: 0, right: 0, position: "absolute" }}
          >
            {/* {checkPermission("Store", "is_add") ? (
              <Button
                variant="primary"
                onClick={() => {
                  navigate(
                    `/stores/store/${
                      tabActive === "store" ? "form" : "formgroup"
                    }`
                  );
                }}
              >
                {tabActive === "store" ? "Tambah Toko" : "Tambah Group"}
              </Button>
            ) : null} */}
            {checkPermission("Store", "is_add") ? (
              tabActive === "store" ? (
                <Button
                  variant="primary"
                  onClick={() => {
                    navigate(`/stores/store/form`);
                  }}
                >
                  Tambah Toko
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={() => {
                    navigate(`/stores/group-store/create`);
                  }}
                >
                  Tambah Group
                </Button>
              )
            ) : null}
          </Stack>
        </Box>

        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          margin={"0 0 2% 0"}
        >
          <SearchBox>
            <StyledInputBase
              placeholder={
                tabActive === "store" ? "Cari toko..." : "Cari group..."
              }
              inputProps={{ "aria-label": "search" }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </SearchBox>
        </Stack>

        {tabActive === "store" ? (
          <ListStore
            records={stores.data}
            columns={columns}
            progressPending={loading}
            totalRow={
              stores && stores.meta && stores.meta.total ? stores.meta.total : 0
            }
            paginationPerPage={rowsPerPage}
            onChangePage={(page) => setPage(page)}
            onChangeRowsPerPage={(currentRowsPerPage) =>
              setRowsPerPage(currentRowsPerPage)
            }
          />
        ) : (
          <ListGroup
            records={dataGroup}
            columns={columnsGroup}
            totalRow={0}
            onChangePage={(page) => setPage(page)}
          />
        )}
      </Card>
    </MerchantLayout>
  );
};

export default StoreList;
