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
  TextField,
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import IconSandboxSmall from "src/assets/media/icons/ic-sandbox-small.svg";

interface RouteState {
  data: any;
  status: string;
}

const AddBrandPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let { data, status } = location.state as RouteState;
  const [dataAdd, setDataAdd] = useState({
    name: data?.banner_name ?? "",
    dateFrom: data?.date_from ?? "",
    dateTo: data?.date_to ?? "",
    imageWeb: data?.banner_image_web ?? "",
    imageMobile: data?.banner_image_mobile ?? "",
    imagePotrait: data?.banner_image_kiosk ?? "",
    status: data?.is_active ?? false,
  });

  return (
    <MerchantLayout>
      <Stack direction="column">
        <Box sx={styles.boxStyled}>
          <NormalText
            textAlign="start"
            fontWeight={"bold"}
            fontSize={"18px"}
            margin={"0 0 20px 0"}
          >
            Detail Banner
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
              id="outlined-read-only-input"
              sx={{ width: "100%" }}
              value={dataAdd.name}
              InputProps={{
                readOnly: true,
              }}
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Dari Tanggal *
            </NormalText>
            <TextField
              id="outlined-read-only-input"
              sx={{ width: "100%" }}
              value={dataAdd.dateFrom}
              InputProps={{
                readOnly: true,
              }}
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Sampai Tanggal *
            </NormalText>
            <TextField
              id="outlined-read-only-input"
              sx={{ width: "100%" }}
              value={dataAdd.dateTo}
              InputProps={{
                readOnly: true,
              }}
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Gambar Banner Web *
            </NormalText>
            <img
              src={dataAdd.imageWeb}
              style={{ height: 100, width: 200 }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Gambar Banner Mobile *
            </NormalText>
            <img
              src={dataAdd.imageMobile}
              style={{ height: 100, width: 200 }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Gambar Banner Potrait *
            </NormalText>
            <img
              src={dataAdd.imagePotrait}
              style={{ height: 100, width: 200 }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
            <NormalText
              textAlign="left"
              margin={"20px 0 5px 0"}
              fontSize={"14px"}
            >
              Status *
            </NormalText>
            <Switch checked={dataAdd.status} disabled />
            <Box textAlign={"start"} margin={"20px 0 0 0 "}>
              <ButtonMUI
                variant="contained"
                onClick={() => navigate("/informasi/banner")}
                sx={{ width: 100, height: 40, marginRight: 3 }}
                color="error"
              >
                Kembali
              </ButtonMUI>
            </Box>
          </form>
        </Box>
      </Stack>
    </MerchantLayout>
  );
};

export default AddBrandPage;
