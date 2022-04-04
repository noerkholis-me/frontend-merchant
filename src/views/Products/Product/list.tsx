import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid, Switch } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/components/Modal/confirmation";
import {
  getAllProduct,
  ProductResponseProps,
  removeProduct,
} from "src/redux/products";
import useRedux from "src/redux/useRedux";
import { ToastContainer, toast } from "react-toastify";

const ProductList = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [limit, setLimit] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [deletedId, setDeletedId] = React.useState(0);
  const [products, setProducts] = React.useState<ProductResponseProps>();

  const columns = [
    {
      name: "Nama Produk",
      selector: (row: any) => row.product_name,
      sortable: true,
    },
    {
      name: "Tipe",
      selector: (row: any) => row.product_detail.product_type,
      sortable: true,
    },
    {
      name: "Kategori",
      selector: (row: any) => row.category.category_name,
      sortable: true,
    },
    {
      name: "Harga (Rp)",
      selector: (row: any) => row.product_detail.product_price,
      sortable: true,
    },
    {
      name: "Status",
      center: true,
      cell: (row: any) => {
        return <Switch checked={row.status} />;
      },
    },
    {
      name: "Customizable",
      center: true,
      cell: (row: any) => {
        return <Switch checked={row.product_detail.is_customizable} />;
      },
    },
    {
      name: "Action",
      center: true,
      cell: (item: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton aria-label="edit" color="primary" onClick={() => null}>
              <Edit />
            </IconButton>
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() =>
                navigate("/products/product/view/" + item.product_id)
              }
            >
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => {
                setDeletedId(item.product_id);
                setOpen(!open);
              }}
            >
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const handleDelete = () => {
    console.log("Delete Me", deletedId);
    thunkDispatch(removeProduct(deletedId))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success(res.data.message);
          fetchProduct();
          setOpen(!open);
        }
      })
      .catch((err) => {
        toast.error("Terjadi Kesalahan");
        console.log(err);
        setOpen(!open);
      });
  };

  const fetchProduct = () => {
    thunkDispatch(
      getAllProduct({ limit: limit, offset: page - 1, filter: filter })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setProducts(res.data);
        }
      });
  };

  React.useEffect(() => {
    fetchProduct();
  }, [limit, page, filter]);

  return (
    <MerchantLayout>
      <ToastContainer />
      <ConfirmationModal
        open={open}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpen(!open)}
        title="Konfirmasi"
        description="Apakah anda yakin ingin menghapus produk ini?"
      ></ConfirmationModal>
      <Tables
        records={products?.data ?? []}
        columns={columns}
        title="Daftar Produk"
        isSearch={true}
        addButton={true}
        titleAdd="Tambah Produk"
        handleAddButton={() => navigate("/products/product/form")}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        progressPending={loading}
        paginationPerPage={limit}
        totalRow={
          products && products.meta && products.meta.total
            ? products.meta.total
            : 0
        }
        onChangePage={(page) => setPage(page)}
        onChangeRowsPerPage={(currentRowsPerPage, currentPage) =>
          setLimit(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

export default ProductList;
