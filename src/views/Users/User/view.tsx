import React, { useState, useEffect } from "react";
import { Stack } from "../../../components/styled/layout.styled";
import UserGroups from "../layout";
import { useNavigate, useLocation } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import styles from "./styles";
import {
  Box,
  Autocomplete,
  Button as ButtonMUI,
  TextField
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
// import { Button } from "src/components/styled/button.styled";
import { createUser, addUserData } from "src/redux/addUser";
import { getRole, RoleData } from "src/redux/role";
import useRedux from "src/redux/useRedux";

interface RouteState {
    data: any;
    status : string;
  };

const ViewUserPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let { data, status } = location.state as RouteState;
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const [dataAdd, setDataAdd] = useState({
    firstName: data?.first_name?? "",
    lastName: data?.last_name?? "",
    email: data?.email?? "",
    role: {
      id : null,
      name: '',
      description : ''
    },
  });
  
  const {
    thunkDispatch,
    storeState: { Auth, Role, AddUser },
  } = useRedux();

  useEffect(() => {
    thunkDispatch(getRole(Auth.data.access_token))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setRoles(res.data.data);
        }
      })
      .catch((err) => {
        setRoles([]);
        console.error(err);
      });
  }, []);

  
  return (
    <MerchantLayout>
      <UserGroups tabActive={0}>
        <Stack direction="column">
          <Box sx={styles.boxStyled}>
            <NormalText
              textAlign="start"
              fontWeight={"bold"}
              fontSize={"18px"}
              margin={"0 0 20px 0"}
            >
              {status === 'edit' ? 'Edit User' : 'Detail User'}
            </NormalText>
            <form>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                First Name *
              </NormalText>
              <TextField
                    id="outlined-read-only-input"
                    sx={{ width: "100%" }}
                    value={dataAdd.firstName}
                    InputProps={{
                        readOnly: true,
                    }}
                />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Last Name *
              </NormalText>
              <TextField
                    id="outlined-read-only-input"
                    sx={{ width: "100%" }}
                    value={dataAdd.lastName}
                    InputProps={{
                        readOnly: true,
                    }}
                />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Email *
              </NormalText>
              <TextField
                    id="outlined-read-only-input"
                    sx={{ width: "100%" }}
                    value={dataAdd.email}
                    InputProps={{
                        readOnly: true,
                    }}
              />
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Role *
              </NormalText>
              <TextField
                    id="outlined-read-only-input"
                    sx={{ width: "100%" }}
                    value={dataAdd.email}
                    InputProps={{
                        readOnly: true,
                    }}
              />
              <Box textAlign={"start"} margin={"20px 0 0 0 "}>
                <ButtonMUI
                  variant="contained"
                  onClick={() => navigate("/users/list")}
                  sx={{ width: 100, height: 40, marginRight: 3 }}
                  color="primary"
                >
                  Back
                </ButtonMUI>
              </Box>
            </form>
          </Box>
        </Stack>
      </UserGroups>
    </MerchantLayout>
  );
};

export default ViewUserPage;
