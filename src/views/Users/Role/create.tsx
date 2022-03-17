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

interface PayloadProps {
  role: String;
  description: String;
}

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Dashboard", 159, 6.0, 24, 4.0),
  createData("Orders", 237, 9.0, 37, 4.3),
  createData("Banners", 262, 16.0, 24, 6.0),
  createData("Customer", 305, 3.7, 67, 4.3),
];

const AddRolePage = () => {
  const navigate = useNavigate();
  const [payload, setPayload] = React.useState<PayloadProps>({
    role: "",
    description: "",
  });
  const [complete, setComplete] = React.useState(false);

  React.useEffect(() => {
    if (payload.role !== "" && payload.description !== "") {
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
            validationText="This field is required"
            validationType={payload.role ? "" : "ERROR"}
          />
          <NormalText margin="10px 0 10px 0">Short Description *</NormalText>
          <InputField
            onChange={(e: any) =>
              setPayload({ ...payload, description: e.target.value })
            }
            validationText="This field is required"
            validationType={payload.description ? "" : "ERROR"}
          />
          <Box sx={{ margin: "0 0 20px 0" }}>
            <NormalText margin="10px 0 10px 0">
              List Feature Enable *
            </NormalText>
            <TableContainer>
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
                  {rows.map((row) => (
                    <TableRow
                      key={row.name}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.name}
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          <Button variant="danger" margin="0 10px 0 0" onClick={() => navigate('/users/roles')}>
            Cancel
          </Button>
          <Button
            variant={complete ? "primary" : "disabled"}
            onClick={() => (complete ? navigate("/users/roles") : null)}
          >
            Save
          </Button>
        </Box>
      </UserGroups>
    </MerchantLayout>
  );
};

export default AddRolePage;
