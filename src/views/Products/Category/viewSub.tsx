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
  TextField
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import IconSandboxSmall from "src/assets/media/icons/ic-sandbox-small.svg";

interface RouteState {
  data: any;
  status: string;
  categoryName: string;
  subCategoryName: string;
};

const AddBrandPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let { data, status, categoryName, subCategoryName } = location.state as RouteState;
  const [dataAdd, setDataAdd] = useState({
    name: categoryName ?? "",
    subName: status === 'view-level-2'? subCategoryName : data?.subcategory_name ?? "",
    subNameLevel: status === 'view-level-3'? data?.subcategory_name ?? "" : "",
    imageWeb: data?.image_web ?? "",
    imageMobile : data?.image_mobile ?? "",
    status : data?.is_active ?? false,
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
              Detail Sub Kategori
            </NormalText>
            <form>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Nama Kategori *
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
                Nama Sub Kategori *
              </NormalText>
              <TextField
                id="outlined-read-only-input"
                sx={{ width: "100%" }}
                value={dataAdd.subName}
                InputProps={{
                  readOnly: true,
                }}
              />
              {status === 'view-level-3' && 
              <>
                <NormalText
                  textAlign="left"
                  margin={"20px 0 5px 0"}
                  fontSize={"14px"}
                >
                  Nama Sub Kategori Level 3 *
                </NormalText>
                <TextField
                  id="outlined-read-only-input"
                  sx={{ width: "100%" }}
                  value={dataAdd.subNameLevel}
                  InputProps={{
                    readOnly: true,
                  }}
                />
              </>
              }
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Gambar Web *
              </NormalText>
              <img src={dataAdd.imageWeb} style={{ height : 100, width : 200}} className="brand-image" alt='image brand' loading="lazy"/>
              <FormHelperText style={{ color: "#1565c0" }}>Dimensi Gambar 1000x1000px</FormHelperText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Gambar Mobile *
              </NormalText>
              <img src={dataAdd.imageMobile} style={{ height : 100, width : 200}} className="brand-image" alt='image brand' loading="lazy"/>
              <FormHelperText style={{ color: "#1565c0" }}>Dimensi Gambar 300x300px</FormHelperText>
              <NormalText
                textAlign="left"
                margin={"20px 0 5px 0"}
                fontSize={"14px"}
              >
                Status *
              </NormalText>
              <Switch checked={dataAdd.status} disabled/>
              <Box textAlign={"start"} margin={"20px 0 0 0 "}>
                <ButtonMUI
                  variant="contained"
                  onClick={() => navigate("/products/categories")}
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
