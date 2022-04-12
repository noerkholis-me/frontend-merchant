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
import { getAllStore, ListStoreData } from "src/redux/storelist";
import { showProduct, ProductType } from "src/redux/products";
import { ToastContainer, toast } from "react-toastify";
import DataTable from "react-data-table-component";
import Dialog from "src/components/Modal/dialog";
import { IconX } from "@tabler/icons";
import CurrencyFormat from "react-currency-format";

const AssignStoreProduct = () => {
  const navigate = useNavigate();
  const { key } = useParams();
  const { thunkDispatch } = useRedux();
  const [page, setPage] = React.useState(0);
  const [limit, setLimit] = React.useState(10);
  const [open, setOpen] = React.useState(false);
  const [stores, setStores] = React.useState<ListStoreData[]>();
  const [product, setProduct] = React.useState<ProductType>();
  const [payload, setPayload] = React.useState({
    store_id: "",
    price: "",
    disc_type: "",
    disc: "",
    price_final: "",
  });

  const discounttype = [
    {
      value: "percent",
      label: "Persentase",
    },
    {
      value: "discount",
      label: "Potongan Harga",
    },
  ];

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
      selector: (row: any) => row.store,
      sortable: true,
    },
    {
      name: "Harga (Rp)",
      selector: (row: any) => row.price,
      sortable: true,
    },
    {
      name: "Status",
      center: true,
      cell: (row: any) => {
        return <Switch checked={row.status} onChange={() => null} />;
      },
    },
  ];

  React.useEffect(() => {
    if (key) {
      thunkDispatch(showProduct(Number(key)))
        .unwrap()
        .then((res) => {
          if (res && res.status === "success") {
            setProduct(res.data.data);
          }
        });
    }
    thunkDispatch(getAllStore({ offset: 0, limit: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setStores(res.data.data);
        }
      });
  }, []);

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
              onChange={(e: any) =>
                setPayload({ ...payload, store_id: e.value })
              }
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
                setPayload({ ...payload, price: e.value });
              }}
            />
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6} md={6}>
                <Dropdown
                  value={payload.disc_type}
                  onChange={(e: any) =>
                    setPayload({ ...payload, disc_type: e.value })
                  }
                  label="Tipe Diskon"
                  options={discounttype}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6}>
                <TextField label={"Diskon"}></TextField>
              </Grid>
            </Grid>
            <TextField
              label={"Harga produk setelah diskon (Rp)"}
              readonly
            ></TextField>
            <Stack direction={"row"} spacing={1} margin={"10px 0 0 0"}>
              <Button variant="primary" onClick={() => setOpen(false)}>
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
          data={datas}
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
