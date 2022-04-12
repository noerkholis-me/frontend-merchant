import React, { useState, useEffect } from "react";
import { Stack } from "../../../components/styled/layout.styled";
import { useNavigate, useLocation } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import styles from "./styles";
import {
  Box,
  Button as ButtonMUI,
  FormHelperText,
  Switch,
  Grid,
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import TextField from "src/components/Inputs/TextField";
// import { Button } from "src/components/styled/button.styled";
import { createBrand, updateBrand } from "src/redux/brands";
import { getRole, RoleData } from "src/redux/role";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import TimePicker from "rc-time-picker";
// import "rc-time-picker/assets/index.css";
// import moment from "moment";
import "./stylesDate.css";

interface RouteState {
  data: any;
  statusUrl: string;
}

const AddBrandPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let { data, statusUrl } = location.state as RouteState;
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState("");
  const [dataAdd, setDataAdd] = useState({
    name: statusUrl === "edit" ? data?.brand_name ?? "" : "",
    dateFrom: new Date(),
    dateTo: new Date(),
    timeFrom: "",
    timeTo: "",
    imageWeb: statusUrl === "edit" ? data?.image_web ?? "" : "",
    imageWebName: statusUrl === "edit" ? data?.image_web ?? "" : "",
    imageMobileName: statusUrl === "edit" ? data?.image_mobile ?? "" : "",
    imageMobile: statusUrl === "edit" ? data?.image_mobile ?? "" : "",
    status: statusUrl === "edit" ? data?.is_active : false,
  });
  const [loading, setLoading] = useState(true);
  const [errorValidasi, setErrorValidasi] = useState({
    name: "",
    imageWeb: "",
    imageMobile: "",
    status: "",
  });

  const {
    thunkDispatch,
    storeState: { Auth, Role, Brand },
  } = useRedux();

  const handleEditUser = () => {
    let dataObject = {
      id: data?.id ?? "",
      data: {
        brand_name: dataAdd.name,
        is_active: dataAdd.status,
      },
      image_web: dataAdd.imageWeb,
      image_mobile: dataAdd.imageMobile,
      access_token: Auth.data.access_token,
    };
    // thunkDispatch(updateBrand(dataObject))
    //   .unwrap()
    //   .then((res) => {
    //     if (res && res.status == "success") {
    //       setLoading(false);
    //       setOpenModal(true);
    //       setStatusModal("success");
    //     } else {
    //       setLoading(false);
    //       setOpenModal(true);
    //       setStatusModal("failed");
    //     }
    //   })
    //   .catch((err) => {
    //     setLoading(false);
    //     setStatusModal("failed");
    //     setOpenModal(true);
    //     console.error(err);
    //   });
    // console.log(Brand);
    setLoading(false);
  };

  const handleAddUser = () => {
    let dataObject = {
      id: "",
      data: {
        brand_name: dataAdd.name,
        is_active: dataAdd.status,
      },
      image_web: dataAdd.imageWebName,
      image_mobile: dataAdd.imageMobileName,
      access_token: Auth.data.access_token,
    };
    // thunkDispatch(createBrand(dataObject))
    //   .unwrap()
    //   .then((res) => {
    //     if (res && res.status == "success") {
    //       setLoading(false);
    //       setOpenModal(true);
    //       setStatusModal("success");
    //     } else {
    //       setLoading(false);
    //       setOpenModal(true);
    //       setStatusModal("failed");
    //     }
    //   })
    //   .catch((err) => {
    //     setLoading(false);
    //     setStatusModal("failed");
    //     setOpenModal(true);
    //     console.error(err);
    //   });
    // console.log(Brand);
    setLoading(false);
  };

  const handleValidate = () => {
    if (!dataAdd.name || !dataAdd.imageWeb || !dataAdd.imageMobile) {
      setErrorValidasi({
        ...errorValidasi,
        name: !dataAdd.name ? "Nama Brands Wajib Diisi" : "",
        imageWeb: !dataAdd.imageWeb ? "Image Web Wajib Diisi" : "",
        imageMobile: !dataAdd.imageMobile ? "Image Mobile Wajib Diisi" : "",
      });
    } else if (dataAdd.name.length > 50) {
      setErrorValidasi({
        ...errorValidasi,
        name: dataAdd.name.length > 50 ? "Maks 50 karakter nama brands" : "",
        imageWeb: "",
        imageMobile: "",
      });
    } else {
      setErrorValidasi({
        ...errorValidasi,
        name: "",
        imageWeb: "",
        imageMobile: "",
        status: "",
      });
      statusUrl === "edit" ? handleEditUser() : handleAddUser();
    }
  };

  const handleImage = (e: any, data: string) => {
    if (e.target.files && e.target.files[0]) {
      let imageName = e.target.files[0];
      var img = new Image();

      img.src = window.URL.createObjectURL(e.target.files[0]);

      img.onload = function () {
        var width = img.naturalWidth;
        var height = img.naturalHeight;
        let imageValidation = data === "imageWeb" ? 1000 : 300;
        if (width > imageValidation || height > imageValidation) {
          setDataAdd({
            ...dataAdd,
            [data]: "",
            [`${data}Name`]: "",
          });
          setErrorValidasi({
            ...errorValidasi,
            [data]: `Dimensi tidak boleh lebih dari ${imageValidation}x${imageValidation}`,
          });
        } else {
          setDataAdd({
            ...dataAdd,
            [data]: img.src,
            [`${data}Name`]: imageName,
          });
          setErrorValidasi({
            ...errorValidasi,
            [data]: "",
          });
        }
      };
    }
  };

  return (
    <MerchantLayout>
      <PopUp open={openModal} handleClose={() => setOpenModal(!openModal)}>
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          {statusModal === "success" ? "Sukses" : "Gagal"}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusModal === "success" ? (
            statusUrl === "edit" ? (
              <span>Berhasil mengupdate data banner</span>
            ) : (
              <span>
                Berhasil menambahkan <br /> banner baru
              </span>
            )
          ) : Brand?.error?.response?.data?.message ? (
            <span>{Brand.error.response.data.message}</span>
          ) : statusUrl === "edit" ? (
            <span>
              Gagal mengupate banner, <br /> silahkan periksa kembali data anda
            </span>
          ) : (
            <span>
              Gagal menambah banner, <br /> silahkan periksa kembali data anda
            </span>
          )}
        </NormalText>
        <Box textAlign={"center"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            onClick={() =>
              statusModal === "success"
                ? navigate("/informasi/banner")
                : setOpenModal(!openModal)
            }
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="error"
          >
            Oke
          </ButtonMUI>
        </Box>
      </PopUp>
      <Stack direction="column">
        <Box sx={styles.boxStyled}>
          <NormalText
            textAlign="start"
            fontWeight={"bold"}
            fontSize={"18px"}
            margin={"0 0 20px 0"}
          >
            {statusUrl === "edit" ? "Edit Banner" : "Tambah Banner"}
          </NormalText>
          <form>
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Nama Banner *
            </NormalText>
            <TextField
              type={"text"}
              style={{ height: 45 }}
              value={dataAdd.name}
              onChange={(event: any) =>
                setDataAdd({
                  ...dataAdd,
                  name: event.target.value,
                })
              }
              validationType={errorValidasi.name ? "ERROR" : ""}
              validationText={errorValidasi.name}
              placeholder="Masukkan nama banner anda"
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Gambar Web *
            </NormalText>
            <form>
              <input
                accept="image/*"
                id="contained-button-file"
                multiple
                type="file"
                onChange={(e: any) => handleImage(e, "imageWeb")}
              />
              {dataAdd.imageWeb && (
                <img
                  src={dataAdd.imageWeb}
                  style={{ height: 200, width: 200 }}
                  className="brand-image"
                  alt="image brand"
                  loading="lazy"
                />
              )}
            </form>
            <FormHelperText style={{ color: "#1565c0" }}>
              Dimensi Gambar 1000x1000px
            </FormHelperText>
            <FormHelperText style={{ color: "#f12147" }}>
              {errorValidasi.imageWeb}
            </FormHelperText>
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Gambar Mobile *
            </NormalText>
            <form>
              <input
                accept="image/*"
                id="contained-button-file"
                multiple
                type="file"
                onChange={(e: any) => handleImage(e, "imageMobile")}
              />
              {dataAdd.imageMobile && (
                <img
                  src={dataAdd.imageMobile}
                  style={{ height: 200, width: 200 }}
                  className="brand-image"
                  alt="image brand"
                  loading="lazy"
                />
              )}
            </form>
            <FormHelperText style={{ color: "#1565c0" }}>
              Dimensi Gambar 300x300px
            </FormHelperText>
            <FormHelperText style={{ color: "#f12147" }}>
              {errorValidasi.imageMobile}
            </FormHelperText>
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Status *
            </NormalText>
            <Switch
              checked={dataAdd.status}
              onChange={(e: any) =>
                setDataAdd({
                  ...dataAdd,
                  status: e.target.checked,
                })
              }
            />
            <FormHelperText style={{ color: "#f12147" }}>
              {errorValidasi.status}
            </FormHelperText>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <NormalText
                  textAlign="left"
                  margin={"20px 0 5px 0"}
                  fontSize={"14px"}
                >
                  Tanggal dan Waktu Dari *
                </NormalText>
                <Grid
                  container
                  direction="row"
                  spacing={2}
                  style={{ margin: 10 }}
                >
                  <div style={{ width: "50%" }}>
                    <DatePicker
                      selected={dataAdd.dateFrom}
                      onChange={(date: any) =>
                        setDataAdd({
                          ...dataAdd,
                          dateFrom: date,
                        })
                      }
                      className="styleinput"
                    />
                  </div>
                  <input
                    type="time"
                    id="appt"
                    name="appt"
                    min="00:00"
                    max="24:00"
                    required
                    value={dataAdd.timeFrom}
                    onChange={(val: any) =>
                      setDataAdd({
                        ...dataAdd,
                        timeFrom: val.target.value,
                      })
                    }
                    style={styles.inputStyle}
                  />
                </Grid>
              </Grid>
              <Grid item xs={6}>
                <NormalText
                  textAlign="left"
                  margin={"20px 0 5px 0"}
                  fontSize={"14px"}
                >
                  Tanggal dan Waktu Sampai *
                </NormalText>
                <Grid
                  container
                  direction="row"
                  spacing={2}
                  style={{ margin: 10 }}
                >
                  <div style={{ width: "50%" }}>
                    <DatePicker
                      selected={dataAdd.dateTo}
                      onChange={(date: any) =>
                        setDataAdd({
                          ...dataAdd,
                          dateTo: date,
                        })
                      }
                      className="styleinput"
                    />
                  </div>
                  <input
                    type="time"
                    id="appt"
                    name="appt"
                    min="00:00"
                    max="24:00"
                    required
                    value={dataAdd.timeTo}
                    onChange={(val: any) =>
                      setDataAdd({
                        ...dataAdd,
                        timeTo: val.target.value,
                      })
                    }
                    style={styles.inputStyle}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Box textAlign={"start"} margin={"20px 0 0 0 "}>
              <ButtonMUI
                variant="contained"
                onClick={() => navigate("/informasi/banner")}
                sx={{ width: 100, height: 40, marginRight: 3 }}
                color="error"
              >
                Kembali
              </ButtonMUI>
              <ButtonMUI
                variant="contained"
                onClick={() => handleValidate()}
                sx={{ width: 100, height: 40 }}
              >
                Save
              </ButtonMUI>
            </Box>
          </form>
        </Box>
      </Stack>
    </MerchantLayout>
  );
};

export default AddBrandPage;
