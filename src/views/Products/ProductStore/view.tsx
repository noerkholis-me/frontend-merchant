import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { useNavigate, useParams } from "react-router-dom";
import useRedux from "src/redux/useRedux";
import Card from "src/components/Cards/card";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import TextField from "src/components/Inputs/TextField";
import Dropdown, { OptionProps } from "src/components/Inputs/Dropdown";
import { Stack, Box, Switch, Grid } from "@mui/material";
import { discounttypes } from "src/constants/general";
import { getAllStore, ListStoreData } from "src/redux/storelist";
import { formatCurrency } from "src/helper/generalFunction";
import {
  getDetailProductStore,
  assignProductStore,
  ProductDetailResponse,
  ProductDetailState,
  ProductStoreType,
  CreateProductStoreTypes,
} from "src/redux/productStore";
import { ToastContainer, toast } from "react-toastify";
import DataTable from "react-data-table-component";
import Dialog from "src/components/Modal/dialog";
import { IconX } from "@tabler/icons";
import CurrencyFormat from "react-currency-format";

const initial = {
  store_id: "",
  product_id: "",
  is_active: true,
  store_price: "",
  discount_type: "",
  discount: "",
  final_price: 0,
};

const AssignStoreProduct = () => {
  const navigate = useNavigate();
  const { key } = useParams();
  const { thunkDispatch } = useRedux();
  const [page, setPage] = React.useState(0);
  const [limit, setLimit] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [stores, setStores] = React.useState<ListStoreData[]>();
  const [product, setProduct] = React.useState<ProductStoreType>();
  const [payload, setPayload] = React.useState(initial);

  const getTotalDisc = () => {
    if (payload.store_price && payload.discount_type) {
      let type = payload.discount_type;
      let price = Number(payload.store_price);
      let disc = Number(payload.discount);
      let totalDisc = 0;
      let afterPrice = price;
      if (type === "percent") {
        totalDisc = price * (disc / 100);
        afterPrice = price - totalDisc;
      } else {
        afterPrice = price - disc;
      }
      setPayload({
        ...payload,
        final_price: afterPrice,
      });
    }
  };

  let datas = [
    {
      store: "Jakarta",
      price: "15.0000",
      status: true,
    },
    {
      store: "Bandung",
      price: "20.0000",
      status: true,
    },
    {
      store: "Batam",
      price: "30.0000",
      status: true,
    },
  ];

  const columns = [
    {
      name: "Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
    },
    {
      name: "Harga (Rp)",
      cell: (row: any) => {
        return formatCurrency(row.store_price);
      },
      sortable: true,
    },
    {
      name: "Diskon",
      cell: (row: any) => {
        return (
          <NormalText>
            {row.discount_type === "discount" ? "Rp" : ""}{" "}
            {row.discount === "discount"
              ? formatCurrency(row.discount)
              : row.discount}
            {row.discount_type === "percent" ? "%" : ""}
          </NormalText>
        );
      },
    },
    {
      name: "Harga Diskon",
      cell: (row: any) => {
        return formatCurrency(row.final_price);
      },
    },
    {
      name: "Status",
      center: true,
      cell: (row: any) => {
        return <Switch checked={row.is_active} onChange={() => null} />;
      },
    },
  ];

  const handleSave = () => {
    let form: CreateProductStoreTypes = {
      discount: Number(payload.discount),
      discount_type: payload.discount_type,
      is_active: true,
      final_price: Number(payload.final_price),
      product_id: Number(key),
      store_id: Number(payload.store_id),
      store_price: Number(payload.store_price),
    };

    thunkDispatch(assignProductStore(form))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success("Produk toko berhasil di assign!");
          setOpen(false);
          setPayload(initial);
          fetchDetail();
        }
      });
  };

  const fetchDetail = () => {
    thunkDispatch(getDetailProductStore(Number(key)))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProduct(res.data.data);
          console.log(res);
        }
      });
  };

  React.useEffect(() => {
    if (key) {
      fetchDetail();
    }
    thunkDispatch(getAllStore({ offset: 0, limit: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setStores(res.data.data);
        }
      });
  }, []);

  React.useEffect(() => {
    getTotalDisc();
  }, [payload.store_price, payload.discount, payload.discount_type]);

  return (
    <MerchantLayout>
      <ToastContainer />
      <Dialog open={open} handleClose={() => setOpen(false)}>
        <Box sx={{ backbround: "white" }}>
          <Stack
            margin={"0 0 10px 0"}
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
          >
            <NormalText fontWeight="bold" fontSize={"18px"}>
              Harga Toko
            </NormalText>
            <IconX
              style={{ cursor: "pointer" }}
              onClick={() => setOpen(false)}
            />
          </Stack>
          <Grid item xs={12} sm={12} md={12}>
            <Dropdown
              value={payload.store_id}
              onChange={(e: any) => {
                setPayload({ ...payload, store_id: e });
              }}
              label="Pilih Toko"
              options={
                stores
                  ? stores.map((item) => {
                      return {
                        label: item.store_name,
                        value: item.id,
                      } as OptionProps;
                    })
                  : []
              }
            />
            <NormalText fontSize={"12px"}>Harga Produk (Rp) *</NormalText>
            <CurrencyFormat
              customInput={TextField}
              thousandSeparator={true}
              onValueChange={(e: any) => {
                setPayload({ ...payload, store_price: e.value });
              }}
            />
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6} md={6}>
                <Dropdown
                  value={payload.discount_type}
                  onChange={(e: any) =>
                    setPayload({ ...payload, discount_type: e })
                  }
                  label="Tipe Diskon"
                  options={discounttypes}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField
                  value={payload.discount}
                  onChange={(e: any) =>
                    setPayload({ ...payload, discount: e.target.value })
                  }
                  label={"Diskon"}
                ></TextField>
              </Grid>
            </Grid>
            <TextField
              label={"Harga produk setelah diskon (Rp)"}
              readonly
              value={payload.final_price}
            ></TextField>
            <Stack direction={"row"} spacing={1} margin={"10px 0 0 0"}>
              <Button variant="primary" onClick={() => handleSave()}>
                Simpan
              </Button>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Batal
              </Button>
            </Stack>
          </Grid>
        </Box>
      </Dialog>
      <Card>
        <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
          Assign Produk Toko
        </NormalText>
        <NormalText fontSize="12px">Nama Produk</NormalText>
        <NormalText fontWeight="bold" fontSize="14px">
          {product?.product_name}
        </NormalText>
        <NormalText fontSize="12px" margin="10px 0 0 0 ">
          Harga Produk
        </NormalText>
        <NormalText fontWeight="bold" fontSize="14px">
          Rp. {Number(product?.product_detail.product_price)}
        </NormalText>
        <Button
          variant="primary"
          onClick={() => setOpen(true)}
          margin={"20px 0 20px 0"}
        >
          Tambah Toko {"&"} Harga Toko
        </Button>

        <NormalText fontWeight="bold" fontSize="20px" margin="20px 0 10px 0">
          Daftar Produk Toko
        </NormalText>
        <DataTable
          columns={columns}
          data={
            product && product.productStore && product.productStore.length > 0
              ? product.productStore
              : []
          }
          responsive
          pagination
          striped
          paginationTotalRows={datas.length}
          paginationPerPage={limit}
          onChangeRowsPerPage={(limit) => setLimit(limit)}
          onChangePage={(page) => setPage(page)}
          paginationServer
        />
      </Card>
    </MerchantLayout>
  );
};

export default AssignStoreProduct;
