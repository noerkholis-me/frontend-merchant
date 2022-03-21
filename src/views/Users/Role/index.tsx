import React from "react";
import Tables from "src/components/Table/tableData";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { IconButton, Grid } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import UserGroups from "../layout";
import { useNavigate } from "react-router-dom";
import { getRole, RoleData } from "src/redux/role";
import useRedux from "src/redux/useRedux";

const ListRoles = () => {
  const navigate = useNavigate();
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const handleDelete = (data: any) => {
    console.log(data.id);
  };

  const {
    thunkDispatch,
    storeState: { Auth, Role },
  } = useRedux();

  React.useEffect(() => {
    thunkDispatch(getRole(Auth.data.access_token))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setRoles(res.data.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const columns = [
    {
      name: "Role",
      selector: "name",
      sortable: true,
    },
    {
      name: "Description",
      selector: "description",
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
