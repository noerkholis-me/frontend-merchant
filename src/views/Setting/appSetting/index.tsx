import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import {
  Box,
  Button as ButtonMUI,
  FormHelperText,
  Grid
} from "@mui/material";
import TextField from "src/components/Inputs/TextField";
import UserGroups from "../layout";
// import useRedux from "src/redux/useRedux";
// import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";
// import ConfirmationModal from "src/components/Modal/confirmation";
import { SketchPicker } from 'react-color';
import { uploadImage } from "src/helper/uploadFile";

const Page = () => {
  const navigate = useNavigate();
  const [displayPrimaryColorPicker, setDisplayPrimaryColorPicker] = useState(false);
  const [displaySecondaryColorPicker, setDisplaySecondaryColorPicker] = useState(false);
  const [data, setData] = useState({
    name : '',
    primaryColor: '#252525',
    secondaryColor: '#353535',
    appLogo: '',
    favIcon : '',
    thershold: '',
  });
  const [errorValidasi, setErrorValidasi] = useState({
    name : '',
    primaryColor: '',
    secondaryColor: '',
    appLogo: '',
    favIcon : '',
    thershold: '',
  });

  const handleClick = () => {
    setDisplayPrimaryColorPicker(!displayPrimaryColorPicker)
  };

  const handleClickSecondary = () => {
    setDisplaySecondaryColorPicker(!displaySecondaryColorPicker)
  };

  const handleClose = () => {
    setDisplayPrimaryColorPicker(false)
    setDisplaySecondaryColorPicker(false)
  };


  const handleImage = (e: any, data: string) => {
    if (e.target.files && e.target.files[0]) {
      let imageName = e.target.files[0];
      let fileSize = imageName.size / (1024 * 1024);
      var img = new Image();
      img.src = window.URL.createObjectURL(imageName);
      img.onload = function () {
        var width = img.naturalWidth;
        var height = img.naturalHeight;
        var ValidHeight = data === "appLogo" ? 1080 : 540;
        var ValidWidth = data === "appLogo" ? 1755 : 960;
        if (width > ValidWidth || height > ValidHeight || fileSize > 5) {
          setErrorValidasi({
            ...errorValidasi,
            [data]: `Resolusi gambar maks. ${ValidHeight}x${ValidWidth} & ukuran maks. 5MB`,
          });
        } else {
          handleUploadFile(imageName, data).then((res: any) => {
            console.log("OK");
          });
          setErrorValidasi({
            ...errorValidasi,
            [data]: "",
          });
        }
      };
    }
  };

  const handleUploadFile = async (file: any, typeUpload: string) => {
    let formdata = new FormData();
    formdata.append("image_count", "1");
    formdata.append("image-1", file);
    await uploadImage(formdata, "setting").then((res) => {
      if (res.status === 200) {
        setData({
          ...data,
          [typeUpload]: res.data.data["image-1"],
        });
      }
    });
  };

  return (
    <MerchantLayout>
      <UserGroups tabActive={0}>
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"10px 0 20px 0"}
        >
          Tampilan
        </NormalText>
        <TextField
          type={"text"}
          label={"Nama Merchant"}
          isRequired
          value={data.name}
          onChange={(event: any) =>
            setData({
              ...data,
              name: event.target.value,
            })
          }
          validationType={
            errorValidasi.name || data.name.length > 50 ? "ERROR" : ""
          }
          validationText={errorValidasi.name}
          placeholder="Masukkan nama merchant anda"
        />
        <Grid direction='row' container sx={{ marginTop : '10px' }}>
          <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
            Primary Color *
          </NormalText>
          <div
            style={{
              padding: "5px",
              background: "#fff",
              borderRadius: "1px",
              boxShadow: "0 0 0 1px rgba(0,0,0,.1)",
              display: "inline-block",
              cursor: "pointer",
              height: '25px',
              margin: '20px'
            }}
            onClick={() => handleClick()}
          >
            <div
              style={{
                width: "36px",
                height: "14px",
                borderRadius: "2px",
                background: data.primaryColor,
              }}
            />
          </div>
          {displayPrimaryColorPicker ? (
            <div style={{ position: "absolute", zIndex: "2" }}>
              <div
                style={{
                  position: "fixed",
                  top: "0px",
                  right: "0px",
                  bottom: "0px",
                  left: "0px",
                }}
                onClick={() => handleClose()}
              />
              <SketchPicker
                color={data.primaryColor}
                onChangeComplete={(color: any) =>
                  setData({
                    ...data,
                    primaryColor: color.hex,
                  })
                }
              />
            </div>
          ) : null}
          <TextField
            type={"text"}
            label={""}
            isRequired
            value={data.primaryColor}
            onChange={(event: any) =>
              setData({
                ...data,
                primaryColor: event.target.value,
              })
            }
            style={{ width : '80px'}}
            validationType={
              errorValidasi.primaryColor ? "ERROR" : ""
            }
            validationText={errorValidasi.primaryColor}
            placeholder="Masukkan primary color anda"
          />
        </Grid>
        <Grid direction='row' container>
          <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
            Secondary Color *
          </NormalText>
          <div
            style={{
              padding: "5px",
              background: "#fff",
              borderRadius: "1px",
              boxShadow: "0 0 0 1px rgba(0,0,0,.1)",
              display: "inline-block",
              cursor: "pointer",
              height: '25px',
              margin: '20px'
            }}
            onClick={() => handleClickSecondary()}
          >
            <div
              style={{
                width: "36px",
                height: "14px",
                borderRadius: "2px",
                background: data.secondaryColor,
              }}
            />
          </div>
          {displaySecondaryColorPicker ? (
            <div style={{ position: "absolute", zIndex: "2" }}>
              <div
                style={{
                  position: "fixed",
                  top: "0px",
                  right: "0px",
                  bottom: "0px",
                  left: "0px",
                }}
                onClick={() => handleClose()}
              />
              <SketchPicker
                color={data.secondaryColor}
                onChangeComplete={(color: any) =>
                  setData({
                    ...data,
                    secondaryColor: color.hex,
                  })
                }
              />
            </div>
          ) : null}
          <TextField
            type={"text"}
            label={""}
            isRequired
            value={data.secondaryColor}
            onChange={(event: any) =>
              setData({
                ...data,
                secondaryColor: event.target.value,
              })
            }
            style={{ width : '80px'}}
            validationType={
              errorValidasi.secondaryColor ? "ERROR" : ""
            }
            validationText={errorValidasi.secondaryColor}
            placeholder="Masukkan secondary color anda"
          />
        </Grid>
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"15px 0 20px 0"}
        >
          Gambar
        </NormalText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          App Logo *
        </NormalText>
        <form>
          <input
            accept="image/*"
            id="contained-button-file"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, "applogo")}
          />
          {data.appLogo && (
            <img
              src={data.appLogo}
              style={{ height: 130, width: 340 }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
          )}
        </form>
        <FormHelperText style={{ color: "#1565c0" }}>
          Resolusi gambar maks. 1080x1755 Pixels {"&"} ukuran maks. 5MB
        </FormHelperText>
        <FormHelperText style={{ color: "#f12147" }}>
          {errorValidasi.appLogo}
        </FormHelperText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Favicon *
        </NormalText>
        <form>
          <input
            accept="image/*"
            id="contained-button-file"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, "favicon")}
          />
          {data.favIcon && (
            <img
              src={data.favIcon}
              style={{ height: 100, width: 220 }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
          )}
        </form>
        <FormHelperText style={{ color: "#1565c0" }}>
          Resolusi gambar maks. 960x540 Pixels {"&"} ukuran maks. 5MB
        </FormHelperText>
        <FormHelperText style={{ color: "#f12147" }}>
          {errorValidasi.favIcon}
        </FormHelperText>
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"15px 0 20px 0"}
        >
          Radius Toko
        </NormalText>
        <TextField
          type={"text"}
          label={"Thershold"}
          isRequired
          value={data.name}
          onChange={(event: any) =>
            setData({
              ...data,
              thershold: event.target.value,
            })
          }
          validationType={
            errorValidasi.thershold || data.thershold.length > 50 ? "ERROR" : ""
          }
          validationText={errorValidasi.name}
          placeholder="Masukkan thershold anda"
        />
        <Box textAlign={"start"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            // onClick={() => handleValidate()}
            sx={{ width: 100, height: 40 }}
          >
            Simpan
          </ButtonMUI>
        </Box>
      </UserGroups>
    </MerchantLayout>
  );  
};

export default Page;
