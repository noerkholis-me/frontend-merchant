import { useState, useEffect } from "react";
import MainLayout from "src/components/Layouts/MainLayout";
import { Grid, Stack, Box } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import { useNavigate } from "react-router-dom";
import PopUp from "src/components/Modal/modal";
import styled from "styled-components";
import { AuthLoginProps } from "src/redux/auth/types";
import useRedux from "src/redux/useRedux";
import {
  AuthLogin,
  AuthForgotPassword,
  GetAccountList,
  AuthLoginStep2,
} from "src/redux/auth/authService";
import TextField from "src/components/Inputs/TextField";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
// import LoginCover from "../../assets/media/images/login-cover.jpg";
import LoginCover from "../../assets/media/images/newBackgroundImage.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  isAuthenticated,
  validateEmail,
  getDecryptedUser,
} from "src/helper/generalFunction";

const Login = () => {
  const navigate = useNavigate();

  const {
    thunkDispatch,
    storeState: { Auth },
  } = useRedux();
  const [openForgotPassword, setOpenForgotPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isNotRegistered, setIsNotRegistered] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [isLoginFailed, setIsLoginFailed] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [credentials, setCredentials] = useState<AuthLoginProps>({
    email: "",
    password: "",
  });
  const delay = (t: any) => new Promise((resolve) => setTimeout(resolve, t));
  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/");
    }
  }, [Auth, thunkDispatch]);

  const handleLogin = (e: any) => {
    e.preventDefault();
    setIsSubmitted(true);
    setLoading(true);
    if (
      credentials.email &&
      validateEmail(credentials.email) &&
      credentials.password.length >= 8 &&
      credentials.password
    ) {
      thunkDispatch(AuthLogin(credentials))
        .unwrap()
        .then((res) => {
          if (res.status === "error") {
            setIsLoginFailed(true);
            if (res.error.response) {
              setErrorMessage(res.error.response.data.message);
            } else {
              toast.error(res.error.message);
            }
            setLoading(false);
          } else {
            return setTimeout(() => {
              setLoading(false);
              setIsLoginFailed(false);
            }, 500);
          }
        })
        .then(() => {
          return delay(1000);
        })
        .then(() => {
          const decrypted = getDecryptedUser();
          const auth = JSON.parse(decrypted.Auth);
          let token = auth.data.access_token;
          return token;
        })
        .then((token) => {
          return thunkDispatch(GetAccountList(token)).unwrap();
        })
        .then((res) => {
          const data = res.data;
          if (data.length === 1) {
            navigate("/choose-account");
            let payload: any = { id: data[0].id, email: data[0].email };
            // return thunkDispatch(AuthLoginStep2(payload))
            //   .unwrap()
            //   .then(() => {
            //     setTimeout(() => {
            //       navigate("/");
            //     }, 500);
            //   });
          } else if (data.length > 1) {
            navigate("/choose-account");
          }
        })
        .catch((err) => {
          setLoading(false);
          console.error(err);
        });
    }
  };

  const submitForgotPassword = (e: any) => {
    e.preventDefault();
    thunkDispatch(AuthForgotPassword(forgotEmail))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success(
            "Email pemulihan kata sandi telah dikirim ke email anda!"
          );
          setOpenForgotPassword(false);
        } else {
          setIsNotRegistered(true);
        }
      });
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
          Lupa kata sandi
        </NormalText>
        <NormalText textAlign="center" fontSize={"15px"} margin={"0 0 20px 0"}>
          Masukkan alamat email anda di bawah ini <br /> dan kami akan
          mengirimkan tautan untuk mereset <br /> kata sandi Anda
        </NormalText>
        <form onSubmit={submitForgotPassword}>
          <TextField
            IconComponent={
              <FontAwesomeIcon icon={faEnvelope} color={"#495057"} />
            }
            type={"email"}
            value={forgotEmail}
            onChange={(e: any) => setForgotEmail(e.target.value)}
            validationType={isNotRegistered ? "ERROR" : ""}
            validationText="Email tidak terdaftar"
            placeholder="Masukkan alamat email Anda"
          ></TextField>
          <Box textAlign={"center"} margin={"10px 0 0 0"}>
            <Button variant={"primary"}>Kirim Permintaan</Button>
          </Box>
        </form>
      </PopUp>
      <Box>
        <ToastContainer />
        <Grid container>
          <Grid item xs={12} sm={12} md={6}>
            <BoxStyled
              sx={{
                background: `url(${LoginCover}) no-repeat`,
                backgroundSize: "cover",
                height: "100vh",
              }}
            ></BoxStyled>
          </Grid>
          <Grid item xs={12} sm={12} md={6}>
            <BoxRight
              height="100vh"
              display={"flex"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Stack direction={"column"} alignItems={"center"}>
                <Boxs>
                  <NormalText
                    textAlign="center"
                    fontSize="25px"
                    fontWeight="bold"
                  >
                    Login
                  </NormalText>
                  <NormalText
                    textAlign="center"
                    margin="0 0 15px 0"
                    wordBreak="break-word"
                    fontSize={"14px"}
                  >
                    Silakan masukkan informasi Anda di bawah ini untuk
                    melanjutkan
                  </NormalText>
                  {isLoginFailed && (
                    <NormalText
                      textAlign="center"
                      margin="0 0 15px 0"
                      fontSize={"15px"}
                      color={"#f12147"}
                    >
                      {/* Email atau password salah */}
                      {errorMessage}
                    </NormalText>
                  )}
                  <form onSubmit={handleLogin}>
                    <Stack direction={"column"}>
                      <TextField
                        IconComponent={
                          <FontAwesomeIcon
                            icon={faEnvelope}
                            color={"#495057"}
                          />
                        }
                        value={credentials.email}
                        validationType={isSubmitted ? "ERROR" : ""}
                        validationText={
                          isSubmitted
                            ? credentials.email === ""
                              ? "Silahkan masukan email anda"
                              : !validateEmail(credentials.email) &&
                                credentials.email
                              ? "Silahkan masukan email yang valid"
                              : ""
                            : ""
                        }
                        onChange={(e) =>
                          setCredentials({
                            ...credentials,
                            email: e.target.value,
                          })
                        }
                        placeholder={"Email"}
                      ></TextField>
                      <TextField
                        IconComponent={
                          <FontAwesomeIcon icon={faLock} color={"#495057"} />
                        }
                        type={"password"}
                        validationText={
                          credentials.password.length < 8 &&
                          credentials.password
                            ? "Pasword minimal 8 karakter"
                            : credentials.password === ""
                            ? "Silahkan masukan password anda"
                            : ""
                        }
                        validationType={
                          isSubmitted
                            ? credentials.password.length < 8 ||
                              !credentials.password
                              ? "ERROR"
                              : ""
                            : ""
                        }
                        value={credentials.password}
                        onChange={(e) =>
                          setCredentials({
                            ...credentials,
                            password: e.target.value,
                          })
                        }
                        placeholder={"Kata sandi"}
                      ></TextField>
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
                        color={"#007bff"}
                        isPressable
                      >
                        Lupa kata sandi
                      </NormalText>
                      <Button
                        type="submit"
                        variant={loading ? "disabled" : "primary"}
                        disabled={loading}
                      >
                        {loading ? "Tunggu Sebentar" : "Masuk"}
                      </Button>
                    </Stack>
                  </form>
                </Boxs>
              </Stack>
            </BoxRight>
          </Grid>
        </Grid>
      </Box>
    </MainLayout>
  );
};

const Boxs = styled(Box)`
  @media only screen and (max-width: 786px) {
    width: 80%;
  }
`;

const BoxStyled = styled(Box)`
  @media only screen and (max-width: 786px) {
    height: 20vh;
  }
`;
const BoxRight = styled(Box)`
  @media only screen and (max-width: 900px) {
    height: 70vh;
    align-items: start;
    margin: 10vh 0 0 0;
  }
`;

export default Login;
