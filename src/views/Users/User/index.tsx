import React, { useState, useEffect } from "react";
import { Stack } from "src/components/styled/layout.styled";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import { records } from "./dummy";
import {
  Switch,
  IconButton,
  Grid,
  Button as ButtonMUI,
  Box,
} from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import UserGroups from "../layout";
import { getListUser, UserResponseProps } from "src/redux/user";
import { deleteUser } from "src/redux/deleteUser";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<UserResponseProps>({} as UserResponseProps);
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [idUser, setIdUser] = useState(0);
  const [statusDel, setStatusDel] = useState("");

  const handleDeleteUser = (id: any) => {
    setIdUser(id);
    setOpenModal(true);
  };

  const columns = [
    {
      name: "Name",
      selector: (row: any) => row.full_name,
      sortable: true,
      center: true,
    },
    {
      name: "Role",
      selector: (row: any) => row.role_id,
      center: true,
      sortable: true,
    },
    {
      name: "Email",
      selector: (row: any) => row.email,
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      selector: (row: any) => row.is_active,
      center: true,
      cell: (row: any) => {
        return <Switch checked={row.is_active} disabled />;
      },
    },
    {
      name: "Action",
      center: true,
      cell: (row: any) => {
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
              onClick={() =>
                navigate("/users/list/edit-user", {
                  state: { data: row, status: "edit" },
                })
              }
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="search"
              color="warning"
              onClick={() =>
                navigate("/users/list/view-user", {
                  state: { data: row, status: "view" },
                })
              }
            >
              <Search />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => handleDeleteUser(row.id)}
            >
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const {
    thunkDispatch,
    storeState: { Auth, User },
  } = useRedux();

  const handleGetList = () => {
    let dataObject = {
      offset: offset - 1,
      limit: limit,
      filter: filter,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(getListUser(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setData(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        setLoading(false);
        console.error(err);
      });
    setLoading(false);
  };

  const handleDelete = () => {
    let dataObject = {
      id: idUser,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(deleteUser(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setOpenModal(true);
          setStatusDel("success");
          setLoading(false);
        }
      })
      .catch((err) => {
        setLoading(false);
        setStatusDel("failed");
        console.error(err);
      });
    setLoading(false);
  };

  useEffect(() => {
    handleGetList();
  }, [filter, offset, limit]);

  return (
    <MerchantLayout>
      <PopUp
        open={openModal}
        handleClose={() => {
          setOpenModal(!openModal);
          setStatusDel("");
        }}
      >
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          {statusDel ? "Delete User" : "Confirmation"}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusDel == "success"
            ? "Success delete user"
            : statusDel == "failed"
            ? "Failed delete user"
            : "Are you sure want to delete user?"}
        </NormalText>
        {statusDel ? (
          <Box textAlign={"center"} margin={"20px 0 0 0 "}>
            <ButtonMUI
              variant="contained"
              onClick={() => {
                setOpenModal(!openModal);
                setStatusDel("");
              }}
              sx={{ width: 100, height: 40, marginRight: 3 }}
              color="error"
            >
              Ok
            </ButtonMUI>
          </Box>
        ) : (
          <Box textAlign={"center"} margin={"20px 0 0 0 "}>
            <ButtonMUI
              variant="contained"
              onClick={() => {
                setOpenModal(!openModal);
                setStatusDel("");
              }}
              sx={{ width: 100, height: 40, marginRight: 3 }}
              color="error"
            >
              No
            </ButtonMUI>
            <ButtonMUI
              variant="contained"
              onClick={() => handleDelete()}
              sx={{ width: 100, height: 40, marginRight: 3 }}
              color="primary"
            >
              Yes
            </ButtonMUI>
          </Box>
        )}
      </PopUp>
      <UserGroups tabActive={0}>
        <Tables
          records={data.data}
          columns={columns}
          title="User List"
          isSearch={true}
          addButton={true}
          titleAdd="Add User"
          onChangeSearch={(e) => setFilter(e.target.value)}
          valueSearch={filter}
          handleAddButton={() => navigate("/users/list/add-user")}
          totalRow={data && data.meta && data.meta.total ? data.meta.total : 0}
          progressPending={loading}
          paginationPerPage={limit}
          onChangePage={(page, totalRows) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage, currentPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </UserGroups>
    </MerchantLayout>
  );
};

export default UserListPage;
