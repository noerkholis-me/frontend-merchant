import React, { useEffect } from "react";
import MainLayout from "src/components/Layouts/MainLayout";
import {
  Grid,
  Stack,
  Box,
  Card,
  CardHeader,
  Avatar,
  IconButton,
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { height } from "@mui/system";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { red } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";
import useRedux from "src/redux/useRedux";
import { AuthLoginStep2 } from "src/redux/auth";
import styled from "styled-components";

const ChooseAccount = () => {
  const navigate = useNavigate();
  const {
    thunkDispatch,
    storeState: {
      Auth: { accounts },
    },
  } = useRedux();

  useEffect(() => {
    if (accounts && !accounts.length) {
      navigate("/login");
    }
  }, [accounts, thunkDispatch]);

  const handleLogin = (id: any) => {
    const user = accounts.find((account: { id: any }) => account.id == id);
    console.log(user);
    const data = { id: user?.id, email: user?.email };
    thunkDispatch(AuthLoginStep2(data))
      .unwrap()
      .then((res) => {
        if (res.status === "error") {
          // setIsLoginFailed(true);
          // if (res.error.response) {
          //   setErrorMessage(res.error.response.data.message);
          // } else {
          //   toast.error(res.error.message);
          // }
          // setLoading(false);
        } else {
          setTimeout(() => {
            // setLoading(false);
            // setIsLoginFailed(false);
            navigate("/");
          }, 1000);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };
  return (
    <MainLayout>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="flex-start"
        sx={{ height: "100vh" }}
      >
        <Box mt={20} width="50%">
          <NormalText
            margin="0 0 1rem 0"
            textAlign="center"
            fontSize="25px"
            fontWeight="bold"
          >
            Choose Account
          </NormalText>
          {accounts &&
            accounts.map((account: any) => {
              return (
                <Box key={account.id} onClick={() => handleLogin(account.id)}>
                  <CardStyled sx={{ marginBottom: "1rem" }}>
                    <CardHeader
                      avatar={
                        <Avatar sx={{ bgcolor: red[500] }} aria-label="recipe">
                          {account.full_name.charAt(0)}
                        </Avatar>
                      }
                      title={account.full_name}
                    />
                  </CardStyled>
                </Box>
              );
            })}
        </Box>
        {/* <Box mr={2}>
          <h2>Choose Account</h2>
        </Box> */}
      </Grid>
    </MainLayout>
  );
};

const CardStyled = styled(Card)`
  background-color: #ffffff;
  cursor: pointer;

  :hover {
    background-color: #ededed;
  }
`;

export default ChooseAccount;
