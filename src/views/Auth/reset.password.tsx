import { useState, useEffect } from "react";
import { Grid, Box, Stack } from "@mui/material";
import styled from "styled-components";
import { NormalText } from "src/components/styled/text.styled";
import Card from "src/components/Cards/card";
import InputPassword from "src/components/Inputs/InputPassword";
import { Button } from "src/components/styled/button.styled";
import MainLayout from "src/components/Layouts/MainLayout";
import { useNavigate } from "react-router-dom";

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [payloads, setPayloads] = useState({
    password: "",
    confirmPassword: "",
  });

  useEffect(() => {
    setIsSuccess(payloads.confirmPassword === payloads.password && payloads.password !== '' && payloads.password.length >= 8);
  }, [payloads]);

  return (
    <MainLayout>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={12} md={12} padding={"10px"}>
          <Box padding={"10px"}>
            <img
              src={"https://i.ibb.co/PtbPbyW/sanbox-logo.png"}
              alt={"Sandbox Logo"}
            ></img>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={12}>
          <StackStyled
            direction={"column"}
            alignItems={"center"}
            margin={"5% 0 0 0"}
            padding={"30px"}
          >
            <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
              Reset Password
            </NormalText>
            <Card width={"600px"} background={"#fdfdfd"} padding={"20px"}>
              <NormalText
                textAlign="left"
                margin={"0 0 20px 0"}
                fontSize={"14px"}
              >
                Silahkan masukan password baru
              </NormalText>
              <InputPassword
                value={payloads.password}
                onChange={(e) =>
                  setPayloads({ ...payloads, password: e.target.value })
                }
                validationType={
                  payloads.password !== "" && payloads.password.length < 8
                    ? "ERROR"
                    : ""
                }
                validationText={"Password minimum 8 characters"}
                placeholder={"Password"}
              />
              <InputPassword
                value={payloads.confirmPassword}
                onChange={(e) =>
                  setPayloads({ ...payloads, confirmPassword: e.target.value })
                }
                validationType={
                  payloads.confirmPassword !== "" &&
                  payloads.password !== payloads.confirmPassword
                    ? "ERROR"
                    : ""
                }
                validationText={"Password confirmation not match"}
                placeholder={"Konfirmasi Password"}
              />
              <Button
                onClick={() => isSuccess ? navigate("/login") : null}
                variant={isSuccess ? "primary" : "disabled"}
                width={"100%"}
              >
                Change Password
              </Button>
            </Card>
          </StackStyled>
        </Grid>
      </Grid>
    </MainLayout>
  );
};

const StackStyled = styled(Stack)`
  @media only screen and (max-width: 600px) {
    margin: unset;
    padding: 30px;
  }
`;

export default ResetPasswordPage;
