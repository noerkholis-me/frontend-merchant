import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import UserGroups from "../layout";
import { Box, Checkbox } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import InputField from "src/components/Inputs/InputField";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import useRedux from "src/redux/useRedux";
import { getFeatures } from "src/redux/feature/feature.services";
import {
  createRole,
  showRole,
  ShowRoleProps,
} from "src/redux/role/roleService";
import { CreateRoleTypes } from "src/redux/role/types";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface FeaturesProps {
  feature_id: number;
  feature_name: string;
  key: string;
  is_view: boolean;
  is_add: boolean;
  is_edit: boolean;
  is_delete: boolean;
}

const UpdateRolePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    thunkDispatch,
    storeState: { Auth },
  } = useRedux();

  const [payload, setPayload] = React.useState<CreateRoleTypes>({
    name: "",
    description: "",
    features: [],
  } as unknown as CreateRoleTypes);
  const [complete, setComplete] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [featuresEmpty, setFeaturesEmpty] = React.useState(false);
  const [features, setFeatures] = React.useState([] as FeaturesProps[]);

  const checkFeaturesEmpty = () => {
    return features.find(
      (x) => x.is_view || x.is_add || x.is_edit || x.is_delete
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setFeaturesEmpty(!checkFeaturesEmpty() ? true : false);
    if (complete) {
      // var reqPayload: any = {
      //   ...payload,
      //   key: payload.name.toLowerCase(),
      //   features: features,
      //   access_token: Auth.data.access_token,
      // };
      navigate("/users/roles");
      // thunkDispatch(createRole(reqPayload))
      //   .unwrap()
      //   .then((res) => {
      //     toast.success("Berhasil menyimpan role");
      //   })
      //   .catch((err) => {
      //     toast.success("Gagal menyimpan role");
      //     console.log("Error", err);
      //   });
    }
  };

  React.useEffect(() => {
     thunkDispatch(
      showRole({
        role_id: id,
        access_token: Auth.data.access_token,
      } as unknown as ShowRoleProps)
    )
      .unwrap()
      .then((res) => {
        var result: any = {
          name: res?.data?.data?.name,
          description: res?.data?.data?.description,
          featureList: res?.data?.data?.featureList
        };
        console.log(result);
        setPayload(result);
      })
      .catch((err: any) => console.log("Err", err));
  }, []);

  React.useEffect(() => {
    if (
      payload.name !== "" &&
      payload.description !== "" &&
      payload.name.length <= 50 &&
      payload.description.length <= 100
    ) {
      setComplete(true);
    } else {
      setComplete(false);
    }
  }, [payload]);

  React.useEffect(() => {
    thunkDispatch(getFeatures(Auth.data.access_token))
      .unwrap()
      .then((res) => {
        var temp: any = [];
        if (res && res.status === "success")
          res.data.data.forEach((item) => {
            temp.push({
              feature_id: item.id,
              feature_name: item.name,
              key: item.key,
              is_view: false,
              is_add: false,
              is_edit: false,
              is_delete: false,
            });
          });
        setFeatures(temp);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <MerchantLayout>
      <ToastContainer />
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
            Update Role
          </NormalText>
          <NormalText margin="0 0 10px 0">Role *</NormalText>
          <InputField
            onChange={(e: any) =>
              setPayload({ ...payload, name: e.target.value })
            }
            validationText={
              payload.name === ""
                ? "This field is required"
                : payload.name.length > 50
                ? "Max Character of role name is 50 character"
                : ""
            }
            validationType={
              (submitted && !payload.name) || payload.name.length > 50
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
                  {features.map((row, index) => (
                    <TableRow
                      key={row.feature_id}
                      sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                    >
                      <TableCell component="th" scope="row">
                        {row.feature_name}
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_view}
                          onClick={() => {
                            let temp = [...features];
                            temp[index] = {
                              ...temp[index],
                              is_view: !row.is_view,
                            };
                            setFeatures(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_add}
                          onClick={() => {
                            let temp = [...features];
                            temp[index].is_add = !row.is_add;
                            setFeatures(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_edit}
                          onClick={() => {
                            let temp = [...features];
                            temp[index].is_edit = !row.is_edit;
                            setFeatures(temp);
                          }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Checkbox
                          checked={row.is_delete}
                          onClick={() => {
                            let temp = [...features];
                            temp[index].is_delete = !row.is_delete;
                            setFeatures(temp);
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
          <Button variant={"primary"} onClick={() => handleSubmit()}>
            Save
          </Button>
        </Box>
      </UserGroups>
    </MerchantLayout>
  );
};

export default UpdateRolePage;
