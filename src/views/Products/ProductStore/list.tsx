import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/components/Modal/confirmation";
import {
  getAllProduct,
  ProductResponseProps,
  removeProduct,
  updateStatus,
} from "src/redux/products";
import useRedux from "src/redux/useRedux";
import { ToastContainer, toast } from "react-toastify";
import { NormalText } from "src/components/styled/text.styled";
import Modal from "src/components/Modal/modal";

const ProductStoreList = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [limit, setLimit] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const [filter, setFilter] = React.useState("");
  const [status, setStatus] = React.useState("true");
  const [loading, setLoading] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [assign, setAssign] = React.useState(false);
  const [deletedId, setDeletedId] = React.useState(0);
  const [products, setProducts] = React.useState<ProductResponseProps>();
  const [selectedItem, setSelectedItem] = React.useState({});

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
      name: "Daftar Toko",
      sortable: true,
      cell: () => {
        ("");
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
                navigate(`/products/store-product/${item.product_id}/assign`);
              }}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() => alert("View Action")}
            >
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => {
                alert("Delete Action");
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
      getAllProduct({
        limit: limit,
        offset: page - 1,
        filter: filter ?? "",
        status: status,
      })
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
  }, [limit, page, filter, status]);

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
        title="Produk Toko"
        isSearch={true}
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
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setLimit(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

export default ProductStoreList;
