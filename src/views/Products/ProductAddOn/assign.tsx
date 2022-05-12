import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { useNavigate, useParams } from "react-router-dom";
import useRedux from "src/redux/useRedux";
import Card from "src/components/Cards/card";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import {
  Stack,
  Box,
  Switch,
  Grid,
  TextField,
  Autocomplete,
} from "@mui/material";
import {
  getDetailProductStore,
  ProductStoreType,
} from "src/redux/productStore";
import {
  getDetailProductAddOns,
  ProductAddOnsDetailReponse,
} from "src/redux/productAddon";
import { ToastContainer, toast } from "react-toastify";
import DataTable from "react-data-table-component";
import Dialog from "src/components/Modal/dialog";
import { IconX, IconPlus } from "@tabler/icons";
import { IconButton } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import ConfirmationModal from "src/components/Modal/confirmation";

const initial = {
  id: "",
  store_id: "",
  product_id: "",
  is_active: true,
  store_price: "",
  discount_type: "",
  discount: "",
  final_price: 0,
};

const AssignProductAddOn = () => {
  const navigate = useNavigate();
  const { key } = useParams();
  const { thunkDispatch } = useRedux();
  const [page, setPage] = React.useState(0);
  const [submit, setSubmit] = React.useState(false);
  const [limit, setLimit] = React.useState(5);
  const [open, setOpen] = React.useState(false);
  const [isCreate, setIsCreate] = React.useState(true);
  const [deleteModal, setDeleteModal] = React.useState(false);
  const [deleteID, setDeleteID] = React.useState(0);
  const [product, setProduct] = React.useState<ProductStoreType>();
  const [payload, setPayload] = React.useState(initial);
  const [productAddons, setProductAddons] =
    React.useState<ProductAddOnsDetailReponse>();

  const handleUpdateStatus = (id: number, status: boolean) => {
    console.log("Handle product assign");
  };

  const handleUpdateClick = (store: any) => {
    setIsCreate(false);
    setPayload(store);
    setOpen(true);
  };

  const handleUpdate = () => {
    setSubmit(true);
    console.log("Handle Update");
  };

  const handleDelete = () => {
    console.log("Handle Delete");
  };

  const columns = [
    {
      name: "Product",
      selector: (row: any) => row.product_name,
      sortable: true,
    },
    {
      name: "Tipe",
      selector: (row: any) => row.product_type,
      sortable: true,
    },
    {
      name: "Status",
      center: true,
      cell: (row: any) => {
        return (
          <Switch
            checked={row.is_active}
            onChange={() => handleUpdateStatus(row.id, !row.is_active)}
          />
        );
      },
    },
    {
      name: "Opsi",
      center: true,
      cell: (row: any) => {
        return (
          <>
            <IconButton
              aria-label="edit"
              color="primary"
              onClick={() => {
                setSubmit(false);
                handleUpdateClick(row);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => {
                setDeleteID(row.id);
                setDeleteModal(true);
              }}
            >
              <Delete />
            </IconButton>
          </>
        );
      },
    },
  ];

  const handleSave = () => {
    setSubmit(true);
    console.log("Handle Save");
  };

  const fetchDetail = () => {
    thunkDispatch(getDetailProductStore(Number(key)))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProduct(res.data.data);
          thunkDispatch(getDetailProductAddOns(res.data.data.product_id))
            .unwrap()
            .then((res) => {
              if (res && res.status === "success") {
                setProductAddons(res.data);
              }
            });
        }
      });
  };

  React.useEffect(() => {
    if (key) {
      fetchDetail();
    }
  }, []);

  React.useEffect(() => {
    if (Number(payload.discount) > 100) {
      setPayload({ ...payload, discount: "99" });
    }
  }, [payload.discount_type]);

  return (
    <MerchantLayout>
      <ToastContainer />
      <ConfirmationModal
        open={deleteModal}
        handleClose={() => setDeleteModal(false)}
        handleConfirm={() => handleDelete()}
        description={"Apakah anda yakin ingin menghapus item ini?"}
      />
      <Dialog open={open} handleClose={() => setOpen(false)}>
        <Box sx={{ backbround: "white" }}>
          <Stack
            margin={"0 0 10px 0"}
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <NormalText fontWeight="bold" fontSize={"18px"}>
              {!isCreate ? "Ubah" : ""} Tambah Produk Add-On
            </NormalText>
            <IconX
              style={{ cursor: "pointer" }}
              onClick={() => setOpen(false)}
            />
          </Stack>
          <NormalText
            textAlign="left"
            margin={"10px 0 5px 0"}
            fontSize={"12px"}
          >
            Pilih produk add-ons *
          </NormalText>
          <Autocomplete
            id="combo-box-product-additional"
            options={["A", "B", "C"]}
            getOptionLabel={(option) => option || ""}
            onChange={(event: any, value: any) => console.log("VALUE", value)}
            sx={{ width: "100%" }}
            renderInput={(params) => (
              <TextField
                {...params}
                style={{ fontSize: 12 }}
                size="small"
                placeholder="Cari produk"
                value={""}
              />
            )}
          />
          <NormalText
            textAlign="left"
            margin={"10px 0 5px 0"}
            fontSize={"12px"}
          >
            Tipe produk *
          </NormalText>
          <Grid container spacing={1} alignItems={"center"}>
            <Grid item xs={10} sm={10} md={10}>
              <Autocomplete
                id="combo-box-product-additional"
                options={["A", "B", "C"]}
                getOptionLabel={(option) => option || ""}
                onChange={(event: any, value: any) =>
                  console.log("VALUE", value)
                }
                sx={{ width: "100%" }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    style={{ fontSize: 12 }}
                    size="small"
                    placeholder="Cari / Tambah produk"
                    value={""}
                  />
                )}
              />
            </Grid>
            <Grid item xs={1} sm={1} md={1}>
              <Button onClick={() => setOpen(false)} width={"50px !important"}>
                <IconPlus />
              </Button>
            </Grid>
          </Grid>
          <Stack direction={"row"} spacing={1} margin={"10px 0 0 0"}>
            <Button
              variant="primary"
              onClick={() => (isCreate ? handleSave() : handleUpdate())}
            >
              {isCreate ? "Simpan" : "Simpan Perubahan"}
            </Button>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Batal
            </Button>
          </Stack>
        </Box>
      </Dialog>
      <Card>
        <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
          Assign Produk Add-On
        </NormalText>
        <NormalText fontSize="12px">Nama Produk</NormalText>
        <NormalText fontWeight="bold" fontSize="14px">
          {product?.product_name}
        </NormalText>
        <Button
          variant="primary"
          onClick={() => {
            setSubmit(false);
            setOpen(true);
            setIsCreate(true);
          }}
          margin={"20px 0 20px 0"}
        >
          Tambah Produk Add-On
        </Button>

        <NormalText fontWeight="bold" fontSize="20px" margin="20px 0 10px 0">
          Daftar Produk Add-On
        </NormalText>
        <DataTable
          columns={columns}
          data={
            productAddons &&
            productAddons.data &&
            productAddons.data.productAddOn &&
            productAddons.data.productAddOn.length > 0
              ? productAddons.data.productAddOn
              : []
          }
          responsive
          pagination
          striped
          paginationRowsPerPageOptions={[5, 10, 25, 50]}
          paginationTotalRows={
            productAddons &&
            productAddons.data &&
            productAddons.data.productAddOn &&
            productAddons.data.productAddOn.length > 0
              ? productAddons.data.productAddOn.length
              : 0
          }
          paginationPerPage={limit}
          onChangeRowsPerPage={(limit) => setLimit(limit)}
          onChangePage={(page) => setPage(page)}
        />
        <Button onClick={() => navigate("/products/product-addon")}>
          Kembali
        </Button>
      </Card>
    </MerchantLayout>
  );
};

export default AssignProductAddOn;
