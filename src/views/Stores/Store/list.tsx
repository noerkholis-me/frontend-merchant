import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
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

  const columns = [
    {
      name: "Nama Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
      width: "15vw",
    },
    {
      name: "Kode Toko",
      selector: (row: any) => row.store_code,
      sortable: true,
      width: "12vw",
    },
    {
      name: "Alamat",
      selector: (row: any) => row.address,
      sortable: true,
      width: "17vw",
    },
    {
      name: "Kota",
      selector: (row: any) => row.city.city_name,
      sortable: true,
      width: "15vw",
    },
    {
      name: "No. Telepon",
      selector: (row: any) => row.store_phone,
      sortable: true,
      width: "13vw",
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
                onClick={() => navigate(`/stores/store/${item.id}/update`)}
              >
                <Edit />
              </IconButton>
            )}
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() => navigate(`/stores/store/view/${item.id}`)}
            >
              <Search />
            </IconButton>
            {checkPermission("Store", "is_delete") && (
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
            )}
          </Grid>
        );
      },
      width: "15vw",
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
      <Tables
        records={stores.data}
        columns={columns}
        title="Daftar Toko"
        isSearch={true}
        addButton={checkPermission("Store", "is_add")}
        titleAdd="Tambah Toko"
        handleAddButton={() => navigate("/stores/store/form")}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        onChangePage={(page) => setPage(page)}
        progressPending={loading}
        totalRow={
          stores && stores.meta && stores.meta.total ? stores.meta.total : 0
        }
        paginationPerPage={rowsPerPage}
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setRowsPerPage(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

export default StoreList;
