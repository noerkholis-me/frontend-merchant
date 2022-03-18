import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import UserGroups from "../layout";
import { useNavigate } from "react-router-dom";

const ListRoles = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = React.useState(listdata);
  const handleDelete = (data: any) => {
    console.log(data.id);
  };
  const [open, setOpen] = React.useState(false)

  const columns = [
    {
      name: "Role",
      selector: "role_name",
      sortable: true,
    },
    {
      name: "Description",
      selector: "descr",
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
            <IconButton aria-label="edit" color="warning">
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => handleDelete(item)}
            >
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  return (
    <MerchantLayout>
      <UserGroups tabActive={1}>
        <Tables
          records={roles}
          columns={columns}
          title="Role List"
          isSearch={true}
          addButton={true}
          titleAdd="Add Role"
          handleAddButton={() => navigate("/users/roles/add-role")}
        />
      </UserGroups>
    </MerchantLayout>
  );
};

const listdata = [
  {
    role_name: "Superadmin",
    descr: "Akses tertingi",
    id: 2,
  },
  {
    role_name: "Chef",
    descr: "Hanya bisa mengakses halaman order",
    id: 1,
  },
];

export default ListRoles;
