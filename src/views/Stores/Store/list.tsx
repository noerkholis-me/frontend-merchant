import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import useRedux from "src/redux/useRedux";
import { isAuthenticated } from "src/helper/generalFunction";
import "react-toastify/dist/ReactToastify.css";

const StoreList = () => {
  const navigate = useNavigate();
  const [limit, setLimit] = React.useState(10);
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, []);

  const columns = [
    {
      name: "Store Name",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Address",
      selector: (row: any) => row.address,
      sortable: true,
    },
    {
      name: "City",
      selector: (row: any) => row.city,
      sortable: true,
    },
    {
      name: "Phone",
      selector: (row: any) => row.phone,
      sortable: true,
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
            <IconButton aria-label="edit" color="primary">
              <Edit />
            </IconButton>
            <IconButton aria-label="edit" color="warning" onClick={() => null}>
              <Search />
            </IconButton>
            <IconButton aria-label="delete" color="error" onClick={() => null}>
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  return (
    <MerchantLayout>
      <Tables
        records={storeList}
        columns={columns}
        title="Daftar Toko"
        isSearch={true}
        addButton={true}
        titleAdd="Tambah Toko"
        handleAddButton={() => navigate("/stores/store/form")}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        progressPending={loading}
        paginationPerPage={limit}
        onChangeRowsPerPage={(currentRowsPerPage, currentPage) =>
          setLimit(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

const storeList = [
  {
    name: "Bandung 1",
    address: "Jalan Karapitan",
    city: "Bandung",
    phone: "087565453434",
  },
  {
    name: "Bandung 2",
    address: "Jalan Pelajar Pejuang",
    city: "Bandung",
    phone: "085645364536",
  },
];

export default StoreList;
