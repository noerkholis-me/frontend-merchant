import { useState, useEffect } from "react";
import MainLayout from "src/components/Layouts/MainLayout";
import { Grid, Stack, Box } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import InputField from "src/components/Inputs/InputField";
import InputPassword from "src/components/Inputs/InputPassword";
import { useNavigate } from "react-router-dom";
import PopUp from "src/components/Modal/modal";
import styled from "styled-components";
import { AuthLoginProps } from "src/redux/auth/types";
import useRedux from "src/redux/useRedux";
import { AuthLogin } from "src/redux/auth/authService";

const Login = () => {
  const navigate = useNavigate();
  const {
    thunkDispatch,
    storeState: { Auth },
  } = useRedux();
  const [openForgotPassword, setOpenForgotPassword] = useState(false);
  const [isNotRegistered, setIsNotRegistered] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isLoginFailed, setIsLoginFailed] = useState(false);
  const [credentials, setCredentials] = useState<AuthLoginProps>({
    email: "",
    password: "",
  });

  useEffect(() => {
    if (Auth.data?.isAuthenticated) {
      navigate("/");
    }
  }, [Auth, navigate]);

  const handleLogin = (e: any) => {
    e.preventDefault();
    thunkDispatch(AuthLogin(credentials))
      .unwrap()
      .then((res) => {
        if (res.status === "error") {
          setIsLoginFailed(true);
        } else {
          setIsLoginFailed(false);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const submitForgotPassword = (e: any) => {
    e.preventDefault();
    if (forgotEmail === "registered@gmail.com") {
      navigate("/reset-password");
    } else {
      setIsNotRegistered(true);
    }
  };

  return (
    <MainLayout>
      <PopUp
        open={openForgotPassword}
        handleClose={() => setOpenForgotPassword(!openForgotPassword)}
      >
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          Forgot Password
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          Enter your email address below and we'll send you a link to reset your
          password
        </NormalText>
        <form onSubmit={submitForgotPassword}>
          <InputField
            value={forgotEmail}
            onChange={(e: any) => setForgotEmail(e.target.value)}
            validationType={isNotRegistered ? "ERROR" : ""}
            validationText="Email is not registered"
            placeholder="Enter your email address"
          ></InputField>
          <Box textAlign={"center"}>
            <Button variant={"primary"}>Send Request</Button>
          </Box>
        </form>
      </PopUp>
      <Box>
        <Grid container>
          <Grid item xs={12} sm={12} md={7}>
            <BoxStyled
              height="100vh"
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Stack direction="column" alignItems={"center"}>
                <img
                  src={"https://i.ibb.co/PtbPbyW/sanbox-logo.png"}
                  alt={"Sandbox Logo"}
                ></img>
              </Stack>
            </BoxStyled>
          </Grid>
          <Grid item xs={12} sm={12} md={5} sx={{ background: "#ececec" }}>
            <BoxLeft
              height="100vh"
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Stack direction={"column"} alignItems={"center"}>
                <Box>
                  <NormalText
                    fontFamily="Montserrat"
                    textAlign="center"
                    fontSize="35px"
                    fontWeight={"bold"}
                  >
                    Login
                  </NormalText>
                  <NormalText
                    textAlign="center"
                    color="#999"
                    margin="10px 0 30px 0"
                    fontSize={"14px"}
                  >
                    Please input yout information below to proceed
                  </NormalText>
                  <form onSubmit={handleLogin}>
                    <Stack direction={"column"}>
                      <InputField
                        value={credentials.email}
                        validationType={isLoginFailed ? "ERROR" : ""}
                        validationText={"Wrong email or password"}
                        onChange={(e) =>
                          setCredentials({
                            ...credentials,
                            email: e.target.value,
                          })
                        }
                        placeholder={"Enter your email address"}
                      ></InputField>
                      <InputPassword
                        minLength={8}
                        type={"password"}
                        value={credentials.password}
                        onChange={(e) =>
                          setCredentials({
                            ...credentials,
                            password: e.target.value,
                          })
                        }
                        placeholder={"Enter your password"}
                        label={undefined}
                      ></InputPassword>
                    </Stack>
                    <Stack
                      direction={"row"}
                      justifyContent={"space-between"}
                      alignItems={"center"}
                    >
                      <NormalText
                        onClick={() =>
                          setOpenForgotPassword(!openForgotPassword)
                        }
                        fontWeight="bold"
                        fontSize={"14px"}
                        isPressable
                      >
                        Forgot password
                      </NormalText>
                      <Button
                        type="submit"
                        variant={
                          credentials.email !== "" &&
                          credentials.password !== ""
                            ? "secondary"
                            : "disabled"
                        }
                      >
                        Login
                      </Button>
                    </Stack>
                  </form>
                </Box>
              </Stack>
            </BoxLeft>
          </Grid>
        </Grid>
      </Box>
    </MainLayout>
  );
};

const BoxStyled = styled(Box)`
  @media only screen and (max-width: 900px) {
    height: 20vh;
  }
`;
const BoxLeft = styled(Box)`
  @media only screen and (max-width: 900px) {
    height: 80vh;
  }
`;

export default Login;
