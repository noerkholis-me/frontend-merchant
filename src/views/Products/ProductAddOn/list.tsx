import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  getAllProductStore,
  ProductResponseProps,
} from "src/redux/productStore";
import { getProductAddons, ProductAddOnResponse } from "src/redux/productAddon";
import useRedux from "src/redux/useRedux";
import { ToastContainer, toast } from "react-toastify";

const ProductAddOnList = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [limit, setLimit] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const [filter, setFilter] = React.useState("");
  const [status, setStatus] = React.useState("true");
  const [loading, setLoading] = React.useState(false);
  const [productStores, setProductStore] =
    React.useState<ProductResponseProps>();
  const [productAddOns, setProductAddons] =
    React.useState<ProductAddOnResponse>();

  const columns = [
    {
      name: "No",
      selector: (_row: any, index: number) => index + 1,
      sortable: true,
    },
    {
      name: "Nama Produk",
      selector: (row: any) => row.product_name,
      sortable: true,
    },
    {
      name: "Produk Add-On",
      cell: (row: any) => {
        return row.productAddOn && row.productAddOn.length > 0
          ? row.productAddOn
              .map((item: any) => {
                return item.product_name;
              })
              .join(", ")
          : "";
      },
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
            <IconButton
              aria-label="edit"
              color="primary"
              onClick={() => {
                navigate(`/products/product-addon/${item.product_id}/assign`);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() => {
                navigate(`/products/product-addon/${item.product_id}/view`);
              }}
            >
              <Search />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const fetchProduct = () => {
    thunkDispatch(
      getAllProductStore({
        limit: limit,
        offset: page - 1,
        filter: filter ?? "",
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProductStore(res.data);
        }
      });
  };

  const fetchProductAddOns = () => {
    thunkDispatch(
      getProductAddons({
        limit: limit,
        offset: page - 1,
        filter: filter ?? "",
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProductAddons(res.data);
        }
      });
  };

  React.useEffect(() => {
    fetchProductAddOns();
  }, [limit, page, filter, status]);

  return (
    <MerchantLayout>
      <ToastContainer />
      <Tables
        records={productAddOns?.data ?? []}
        columns={columns}
        title="Produk Add-On"
        isSearch={true}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        progressPending={loading}
        paginationPerPage={limit}
        totalRow={
          productAddOns && productAddOns.meta && productAddOns.meta.total
            ? productAddOns.meta.total
            : 0
        }
        onChangePage={(page) => setPage(page)}
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setLimit(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

export default ProductAddOnList;
