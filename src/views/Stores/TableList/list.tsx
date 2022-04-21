import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid, Switch } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { NormalText } from "src/components/styled/text.styled";
import ConfirmationModal from "src/components/Modal/confirmation";
import styled from "styled-components";

const TableList = () => {
  const navigate = useNavigate();
  const [page, setPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [filter, setFilter] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [deleteId, setDeleteId] = React.useState(0);

  const columns = [
    {
      name: "Nama",
      selector: (row: any) => row.name,
      sortable: true,
    },
    {
      name: "Toko",
      selector: (row: any) => row.store,
      sortable: true,
    },
    {
      name: "Tipe",
      selector: (row: any) => row.type,
      sortable: true,
    },
    {
      name: "Status",
      center: true,
      cell: (item: any) => {
        return <Switch defaultChecked />;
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
              onClick={() => navigate(`/stores/table/${item.id}/update`)}
            >
              <Edit />
            </IconButton>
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
          </Grid>
        );
      },
    },
  ];

  const fetchTableTypes = () => {
    setLoading(true);
    console.log("Fetching Table Types");
    setLoading(false);
  };

  const handleDelete = () => {
    console.log("Delete Action");
    setOpen(!open);
  };

  React.useEffect(() => {
    fetchTableTypes();
  }, [rowsPerPage, filter, page]);

  return (
    <MerchantLayout>
      <ConfirmationModal
        open={open}
        description={"Yakin ingin menghapus tipe meja ini?"}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpen(!open)}
      />
      <Tables
        records={dummy}
        columns={columns}
        title={"Daftar Meja"}
        isSearch={true}
        addButton={true}
        titleAdd="Tambah Meja"
        handleAddButton={() => navigate("/stores/table/form")}
        onChangeSearch={(e) => setFilter(e.target.value)}
        valueSearch={filter}
        onChangePage={(page) => setPage(page)}
        progressPending={loading}
        totalRow={dummy.length}
        paginationPerPage={rowsPerPage}
        onChangeRowsPerPage={(currentRowsPerPage) =>
          setRowsPerPage(currentRowsPerPage)
        }
      />
    </MerchantLayout>
  );
};

const Badge = styled.div`
  background: #009d0e;
  font-size: 10px !important;
  width: fit-content;
  padding: 5px 10px;
  border-radius: 20px;
  color: white;
`;

const dummy = [
  {
    id: "1",
    name: "Meja 1",
    store: "Buah Batu",
    type: "Small (1-2)",
  },
  {
    id: "2",
    name: "Meja 2",
    store: "Buah Batu",
    type: "Small (1-2)",
  },
  {
    id: "3",
    name: "Meja 3",
    store: "Buah Batu",
    type: "Big (1-2)",
  },
  {
    id: "4",
    name: "Meja 4",
    store: "Buah Batu",
    type: "Small (1-2)",
  },
];

export default TableList;
