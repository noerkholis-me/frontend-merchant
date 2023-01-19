import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import {
  IconButton,
  Grid,
  Switch,
  FormControl,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import { Delete, Edit, Filter, Search } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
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
import { formatCurrency } from "src/helper/generalFunction";
import checkPermission from "src/helper/checkPermission";

const ProductList = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [limit, setLimit] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const [filter, setFilter] = React.useState("");
  const [status, setStatus] = React.useState("true");
  const [loading, setLoading] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [deletedId, setDeletedId] = React.useState(0);
  const [products, setProducts] = React.useState<ProductResponseProps>();

  const columns = [
    {
      name: "Nama Produk",
      selector: (row: any) => row.product_name,
      sortable: true,
      width: "20vw",
      height: "20px",
      wrap: true,
      style: { padding: "15px" },
    },
    {
      name: "No. SKU",
      selector: (row: any) => row.no_sku,
      sortable: true,
    },
    {
      name: "Tipe",
      cell: (row: any) => {
        return row.product_detail.product_type === "MAIN"
          ? "Main"
          : "Additional";
      },
      sortable: true,
      width: "6vw",
    },
    {
      name: "Kategori",
      selector: (row: any) =>
        row && row.category && row.category.category_name
          ? row.category.category_name
          : "-",
      sortable: true,
      width: "10vw",
      wrap: true,
    },
    {
      name: "Harga",
      cell: (row: any) => {
        return formatCurrency(row.product_detail.product_price);
      },
      sortable: true,
    },
    {
      name: "Status",
      center: true,
      cell: (row: any) => {
        return (
          <Switch
            checked={row.status}
            onChange={() => handleUpdateStatus(row, "status")}
            disabled={checkPermission("Product", "is_edit") ? false : true}
          />
        );
      },
      width: "5vw",
    },
    {
      name: "Customizable",
      center: true,
      cell: (row: any) => {
        return (
          <Switch
            checked={row.product_detail.is_customizable}
            onChange={() => handleUpdateStatus(row, "customize")}
            disabled={checkPermission("Product", "is_edit") ? false : true}
          />
        );
      },
      width: "10vw",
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
            {checkPermission("Product", "is_edit") && (
              <Link to={`/products/product/${item.product_id}/update`}>
                <IconButton aria-label="edit" color="primary">
                  <Edit />
                </IconButton>
              </Link>
            )}
            <Link to={`/products/product/view/${item.product_id}`}>
              <IconButton aria-label="detail" color="warning">
                <Search />
              </IconButton>
            </Link>

            {checkPermission("Product", "is_delete") && (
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
            )}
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
    setLoading(true);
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
          setLoading(false);
        } else {
          setLoading(false);
        }
      })
      .catch((err) => console.log(err));
  };

  const handleUpdateStatus = (row: any, type: string) => {
    if (type === "status") {
      thunkDispatch(
        updateStatus({
          id: row.product_id,
          status: !row.status,
          is_customizable: row.product_detail.is_customizable,
        })
      )
        .unwrap()
        .then((res) => {
          if (res && res.status === "success") {
            toast.success("Berhasil mengubah status produk");
            fetchProduct();
          }
        });
    } else {
      thunkDispatch(
        updateStatus({
          id: row.product_id,
          status: row.status,
          is_customizable: !row.product_detail.is_customizable,
        })
      )
        .unwrap()
        .then((res) => {
          if (res && res.status === "success") {
            toast.success("Berhasil mengubah status customizable produk");
            fetchProduct();
          }
        })
        .catch((err) => console.log("Error", err));
    }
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
        title="Daftar Produk"
        isSearch={true}
        addButton={checkPermission("Product", "is_add")}
        titleAdd="Tambah Produk"
        filter={
          <Stack direction={"row"} alignItems={"center"}>
            <NormalText
              fontSize={"16px"}
              wordBreak={"break-word"}
              margin={"0 10px 0 0"}
            >
              Filter Status
            </NormalText>
            <FormControl sx={{ minWidth: 250 }}>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                displayEmpty
                inputProps={{ "aria-label": "Without label" }}
                sx={{ height: 40 }}
              >
                <MenuItem value={"true"}>Aktif</MenuItem>;
                <MenuItem value={"false"}>Tidak Aktif</MenuItem>;
              </Select>
            </FormControl>
          </Stack>
        }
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
