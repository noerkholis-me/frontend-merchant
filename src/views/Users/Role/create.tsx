import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import UserGroups from "../layout";
import { Box, Checkbox } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import InputField from "src/components/Inputs/InputField";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { useNavigate } from "react-router-dom";

const AddRolePage = () => {
  const navigate = useNavigate();
  const [payload, setPayload] = React.useState({
    role: "",
    description: "",
  });
  const [complete, setComplete] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [featuresEmpty, setFeaturesEmpty] = React.useState(false);

  const [rows, setRows] = React.useState([
    {
      name: "Dashboard",
      is_view: true,
      is_create: false,
      is_update: false,
      is_delete: false,
    },
    {
      name: "Orders",
      is_view: false,
      is_create: false,
      is_update: false,
      is_delete: false,
    },
    {
      name: "Banners",
      is_view: false,
      is_create: false,
      is_update: false,
      is_delete: false,
    },
    {
      name: "Customers",
      is_view: false,
      is_create: false,
      is_update: false,
      is_delete: false,
    },
  ]);

  const checkFeaturesEmpty = () => {
    return rows.find(
      (x) => x.is_view || x.is_create || x.is_update || x.is_delete
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setFeaturesEmpty(!checkFeaturesEmpty() ? true : false);
    if (complete) {
      navigate("/users/roles")
    }
  };

  React.useEffect(() => {
    if (
      payload.role !== "" &&
      payload.description !== "" &&
      payload.role.length <= 50 &&
      payload.description.length <= 100
    ) {
      setComplete(true);
    } else {
      setComplete(false);
    }
  }, [payload]);

  return (
    <MerchantLayout>
      <UserGroups tabActive={1}>
        <Box
          sx={{
            height: "100%",
            backgroundColor: "white",
            justifyContent: "center",
            border: "0 solid rgba(0,0,0,.125)",
            borderRadius: "0.25rem",
            padding: "10px",
            boxShadow: "0 0 1px rgb(0 0 0 / 13%), 0 1px 3px rgb(0 0 0 / 20%)",
          }}
        >
          <NormalText margin="20px 0 20px 20px" fontWeight="bold">
            Add New Role
          </NormalText>
          <NormalText margin="0 0 10px 0">Role *</NormalText>
          <InputField
            onChange={(e: any) =>
              setPayload({ ...payload, role: e.target.value })
            }
            validationText={
              payload.role === ""
                ? "This field is required"
                : payload.role.length > 50
                ? "Max Character of role name is 50 character"
                : ""
            }
            validationType={
              (submitted && !payload.role) || payload.role.length > 50
                ? "ERROR"
                : ""
            }
          />
          <NormalText margin="10px 0 10px 0">Short Description *</NormalText>
          <InputField
            onChange={(e: any) =>
              setPayload({ ...payload, description: e.target.value })
            }
            validationText={
              payload.description === ""
                ? "This field is required"
                : payload.description.length > 100
                ? "Max Character of short description is 100 character"
                : ""
            }
            validationType={
              (submitted && !payload.description) ||
              payload.description.length > 100
                ? "ERROR"
                : ""
            }
          />
          <Box sx={{ margin: "0 0 20px 0" }}>
            <NormalText>List Feature Enable *</NormalText>
            {featuresEmpty && (
              <NormalText color={"#f12147"} fontSize={"12px"}>
                Please select at least 1 features
              </NormalText>
            )}
            <TableContainer sx={{ margin: "10px 0 0 0" }}>
              <Table
                sx={{ minWidth: 650 }}
                size="small"
                aria-label="a dense table"
              >
                <TableHead sx={{ background: "#f1f1f1", fontWeight: "bold" }}>
                  <TableRow>
                    <TableCell>Menu</TableCell>
                    <TableCell align="right">View</TableCell>
                    <TableCell align="right">Create</TableCell>
                    <TableCell align="right">Update</TableCell>
                    <TableCell align="right">Delete</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows.map((row, index) => (
                    <TableRow
                      key={row.name}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.name}
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_view}
                          onClick={() => {
                            let temp = [...rows];
                            temp[index].is_view = !row.is_view;
                            setRows(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_create}
                          onClick={() => {
                            let temp = [...rows];
                            temp[index].is_create = !row.is_create;
                            setRows(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_update}
                          onClick={() => {
                            let temp = [...rows];
                            temp[index].is_update = !row.is_update;
                            setRows(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_delete}
                          onClick={() => {
                            let temp = [...rows];
                            temp[index].is_delete = !row.is_delete;
                            setRows(temp);
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          <Button
            variant="danger"
            margin="0 10px 0 0"
            onClick={() => navigate("/users/roles")}
          >
            Cancel
          </Button>
          <Button
            variant={"primary"}
            onClick={() => (handleSubmit())}
          >
            Save
          </Button>
        </Box>
      </UserGroups>
    </MerchantLayout>
  );
};

export default AddRolePage;
