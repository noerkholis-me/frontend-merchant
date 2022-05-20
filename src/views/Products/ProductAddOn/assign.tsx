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
  ProductAddOnDataDetailReponse,
  CreateproductAddOns,
  assignProductStore,
  removeProductStore,
} from "src/redux/productAddon";
import {
  getAdditionalProduct,
  ProductAdditional,
  getProductType,
  ProductType,
  createNewProductType,
} from "src/redux/products";
import { ToastContainer, toast } from "react-toastify";
import DataTable from "react-data-table-component";
import Dialog from "src/components/Modal/dialog";
import { IconX, IconPlus } from "@tabler/icons";
import { IconButton } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import ConfirmationModal from "src/components/Modal/confirmation";
import { createFilterOptions } from "@mui/material/Autocomplete";

const filter = createFilterOptions();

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
  const [payload, setPayload] = React.useState<CreateproductAddOns>({
    is_active: true,
    product_assign_id: 0,
    product_id: 0,
    product_type: "",
  });
  const [productAddons, setProductAddons] =
    React.useState<ProductAddOnDataDetailReponse>();
  const [additionals, setAdditionals] = React.useState<ProductAdditional[]>();
  const [productTypes, setProductTypes] = React.useState<ProductType[]>();
  const [val, setVal] = React.useState<ProductType>();
  const [product_type_name, setProductTypeName] = React.useState("");
  const [canCreateProductType, setCanCreateProductType] = React.useState(false);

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
    thunkDispatch(removeProductStore(deleteID))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success("Berhasil menghapus produk add on");
          setDeleteModal(false);
          fetchListAssignedAddon(Number(key));
        }
      });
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
    thunkDispatch(assignProductStore(payload))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success("Berhasil menambah produk add-on");
          fetchListAssignedAddon(payload.product_id);
          setOpen(false);
        }
      });
    console.log("Handle Save", payload);
  };

  const fetchProductType = () => {
    thunkDispatch(getProductType())
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProductTypes(res.data.data);
        }
      });
  };

  const handleSaveProdcutType = () => {
    thunkDispatch(createNewProductType({ product_type: product_type_name }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success("Berhasil manambahkan tipe produk");
          setPayload({ ...payload, product_type: product_type_name });
          if (
            productTypes &&
            productTypes.find((x) => x.product_name === product_type_name)
          ) {
            console.log(
              "ASA",
              productTypes.find((x) => x.product_name === product_type_name)
            );
            setVal(
              productTypes.find((x) => x.product_name === product_type_name)
            );
          }
        } else {
          console.log("ddd", res?.error.response);
          toast.warning(res?.error.response.data.message);
        }
      })
      .catch((e) => {
        console.log("ERROR", e);
      });
  };

  const fetchListAssignedAddon = (id: number) => {
    thunkDispatch(
      getDetailProductAddOns({
        product_id: id,
        limit: limit,
        offset: page,
      })
    )
      .unwrap()
      .then((response) => {
        if (response && response.status === "success") {
          console.log("AAA", response.data);
          setProductAddons(response.data);
        }
      });
  };

  const fetchDetail = () => {
    thunkDispatch(getDetailProductStore(Number(key)))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProduct(res.data.data);
          setPayload({ ...payload, product_id: res.data.data.product_id });
          fetchListAssignedAddon(res.data.data.product_id);
        }
      });
  };

  React.useEffect(() => {
    if (key) {
      fetchDetail();
    }
  }, []);

  React.useEffect(() => {
    fetchListAssignedAddon(Number(key));
  }, [limit, page]);

  React.useEffect(() => {
    fetchProductType();
    thunkDispatch(getAdditionalProduct())
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setAdditionals(res.data.data);
        }
      });
  }, []);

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
            options={additionals ?? []}
            getOptionLabel={(option) => option.product_name || ""}
            onChange={(event: any, value: any) =>
              setPayload({ ...payload, product_assign_id: value.id ?? 0 })
            }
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
                id="combo-box-product-type"
                value={val}
                options={productTypes ?? []}
                getOptionLabel={(option) => option.product_type || ""}
                onChange={(event: any, value: any) => {
                  setPayload({
                    ...payload,
                    product_type: value.product_type,
                  });
                }}
                selectOnFocus
                clearOnBlur
                handleHomeEndKeys
                sx={{ width: "100%" }}
                noOptionsText={
                  "Anda dapat menambah tipe produk baru dengan menekan tombol + disamping"
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    style={{ fontSize: 12 }}
                    size="small"
                    value={payload.product_type}
                    placeholder="Cari / Tambah produk"
                    onChange={(e) => setProductTypeName(e.target.value)}
                  />
                )}
              />
            </Grid>
            <Grid item xs={1} sm={1} md={1}>
              <Button
                onClick={() => handleSaveProdcutType()}
                width={"50px !important"}
              >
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
            productAddons && productAddons.data && productAddons.data.length > 0
              ? productAddons.data
              : []
          }
          responsive
          pagination
          striped
          paginationRowsPerPageOptions={[5, 10, 25, 50]}
          paginationTotalRows={
            productAddons &&
            productAddons.meta &&
            productAddons.meta &&
            productAddons.meta.total
              ? productAddons.meta.total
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
