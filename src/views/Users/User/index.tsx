import React, { useState } from "react";
import { Stack } from "src/components/styled/layout.styled";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import { records } from "./dummy";
import { Switch, IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import UserGroups from "../layout";

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState("");
  const columns = [
    {
      name: "Name",
      selector: "name",
      sortable: true,
      center: true,
    },
    {
      name: "Role",
      selector: "role",
      center: true,
      sortable: true,
    },
    {
      name: "Email",
      selector: "email",
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      selector: "status",
      center: true,
      cell: () => {
        return <Switch defaultChecked />;
      },
    },
    {
      name: "Action",
      center: true,
      cell: () => {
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
            <IconButton aria-label="search" color="warning">
              <Search />
            </IconButton>
            <IconButton aria-label="delete" color="error">
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  return (
    <MerchantLayout>
      <UserGroups tabActive={0}>
        <Tables
          records={records}
          columns={columns}
          title="User List"
          isSearch={true}
          addButton={true}
          titleAdd="Add User"
          handleAddButton={() => navigate('/user/list/add-user')}
        />
      </UserGroups>
    </MerchantLayout>
  );
};

export default UserListPage;
