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
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import TextField from "src/components/Inputs/TextField";
// import { Button } from "src/components/styled/button.styled";
import { createUser, addUserData } from "src/redux/addUser";
import { getRole, RoleData } from "src/redux/role";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";

interface RouteState {
  data: any;
  statusUrl: string;
};

const AddBrandPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let { data, statusUrl } = location.state as RouteState;
  const [roles, setRoles] = React.useState<RoleData[]>([]);
  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState("");
  const [dataAdd, setDataAdd] = useState({
    name: statusUrl === 'edit' ? data?.brand_name?? "" : "",
    imageWeb: statusUrl === 'edit' ? data?.image_web?? "" : "",
    imageWebName : '',
    imageMobileName : statusUrl === 'edit' ? data?.image_mobile ?? "" : "",
    imageMobile :statusUrl === 'edit' ? data?.image_mobile?? "" : "",
    metaTitle:'',
    metaDescription: '',
    metaKeyword: '',
    status : statusUrl === 'edit' ? data?.is_active : false,
    subName: '',
  });
  const [loading, setLoading] = useState(true);
  const [errorValidasi, setErrorValidasi] = useState({
    name: "",
    imageWeb: "",
    imageMobile: "",
    status: "",
    metaTitle:'',
    metaDescription: '',
    metaKeyword: '',
    subName: '',
  });

  const {
    thunkDispatch,
    storeState: { Auth, Role, AddUser },
  } = useRedux();

  useEffect(() => {
    thunkDispatch(getRole({ offset: 0, limit: 0, filter: "" }))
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

  const handleAddUser = () => {
    let dataObject = {
      first_name: dataAdd.name,
      last_name: dataAdd.imageWeb,
      email: dataAdd.metaTitle,
      role_id: dataAdd.status,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(createUser(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setLoading(false);
          setOpenModal(true);
          setStatusModal("success");
        } else {
          setLoading(false);
          setOpenModal(true);
          setStatusModal("failed");
        }
      })
      .catch((err) => {
        setLoading(false);
        setStatusModal("failed");
        setOpenModal(true);
        console.error(err);
      });
    console.log(AddUser);
    setLoading(false);
  };

  const handleValidate = () => {
    if (
      !dataAdd.name ||
      !dataAdd.imageWeb ||
      !dataAdd.imageMobile ||
      !dataAdd.metaTitle ||
      !dataAdd.metaKeyword ||
      !dataAdd.metaDescription ||
      !dataAdd.subName
    ) {
      setErrorValidasi({
        ...errorValidasi,
        name: !dataAdd.name ? "Nama Kategori Wajib Diisi" : "",
        imageWeb: !dataAdd.imageWeb ? "Image Web Wajib Diisi" : "",
        imageMobile: !dataAdd.imageMobile ? "Image Mobile Wajib Diisi" : "",
        metaTitle: !dataAdd.metaTitle ? "Judul Meta Wajib Diisi" : "",
        metaKeyword: !dataAdd.metaKeyword ? "Keyword Meta Wajib Diisi" : "",
        metaDescription: !dataAdd.metaDescription ? "Deskripsi Meta Wajib Diisi" : "",
        subName: !dataAdd.subName ? "Nama Sub Kategori Wajib Diisi" : "",
      });
    } else if (dataAdd.subName.length > 50) {
      setErrorValidasi({
        ...errorValidasi,
        name:
          dataAdd.name.length > 50
            ? "Maks 50 karakter nama brands"
            : "",
        imageWeb: "",
        imageMobile: "",
        metaTitle: "",
        metaKeyword: "",
        metaDescription: "",
        status: "",
        subName: '',
      });
    } else {
      setErrorValidasi({
        ...errorValidasi,
        name: "",
        imageWeb: "",
        imageMobile: "",
        metaTitle: "",
        metaKeyword: "",
        metaDescription: "",
        status: "",
        subName : '',
      });
      handleAddUser();
    }
  };

  const handleImage = (e : any, data : string) => {
    if(e.target.files && e.target.files[0] ){
      let imageName = e.target.files[0].name;
      var img = new Image();

      img.src = window.URL.createObjectURL( e.target.files[0] );

      img.onload = function() {
        var width = img.naturalWidth;
        var height = img.naturalHeight;
        let imageValidation = data === 'imageWeb' ? 1000 : 300
        if(width > imageValidation || height > imageValidation){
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
          })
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
        <span>
          Sukses {statusUrl === 'edit' ? 'Mengupdate' : 'Menambah' } Sub Kategori
        </span>
      ) : AddUser?.error?.response?.data?.message ? (
        <span>{AddUser.error.response.data.message}</span>
      ) : (
        <span>
          Gagal {statusUrl === 'edit' ? 'Mengupdate' : 'Menambah' } Sub Kategori, <br /> mohon periksa kembali form data anda
        </span>
      )}
    </NormalText>
    <Box textAlign={"center"} margin={"20px 0 0 0 "}>
      <ButtonMUI
        variant="contained"
        onClick={() =>
          statusModal === "success"
            ? navigate("/products/categories")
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
        {statusUrl === 'edit' ? "Edit Sub Kategori" : "Tambah Sub Kategori"}
      </NormalText>
      <form>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Nama Kategori *
        </NormalText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"} fontWeight='500'>
          {dataAdd.name}
        </NormalText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Nama Sub Kategori *
        </NormalText>
        <TextField
          type={"text"}
          style={{ height: 45 }}
          value={dataAdd.subName}
          onChange={(event: any) =>
            setDataAdd({
              ...dataAdd,
              subName: event.target.value,
            })
          }
          validationType={errorValidasi.subName ? "ERROR" : ""}
          validationText={errorValidasi.subName}
          placeholder="Masukkan nama brand anda"
        />
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Judul Meta *
        </NormalText>
        <TextField
          type={"text"}
          style={{ height: 45 }}
          value={dataAdd.metaTitle}
          onChange={(event: any) =>
            setDataAdd({
              ...dataAdd,
              metaTitle: event.target.value,
            })
          }
          validationType={errorValidasi.metaTitle ? "ERROR" : ""}
          validationText={errorValidasi.metaTitle}
          placeholder="Masukkan judul meta anda"
        />
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
         Keyword Meta *
        </NormalText>
        <TextField
          type={"text"}
          style={{ height: 45 }}
          value={dataAdd.metaKeyword}
          onChange={(event: any) =>
            setDataAdd({
              ...dataAdd,
              metaKeyword: event.target.value,
            })
          }
          validationType={errorValidasi.metaKeyword ? "ERROR" : ""}
          validationText={errorValidasi.metaKeyword}
          placeholder="Masukkan keyword meta anda"
        />
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Deskripsi Meta *
        </NormalText>
        <TextField
          type={"text"}
          style={{ height: 45 }}
          value={dataAdd.metaDescription}
          onChange={(event: any) =>
            setDataAdd({
              ...dataAdd,
              metaDescription: event.target.value,
            })
          }
          validationType={errorValidasi.metaDescription ? "ERROR" : ""}
          validationText={errorValidasi.metaDescription}
          placeholder="Masukkan deskripsi meta anda"
        />
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Gambar Web *
        </NormalText>
        <form>
          <input
            accept="image/*"
            id="contained-button-file"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, 'imageWeb')
            }
          />
          {dataAdd.imageWeb && <img
            src={dataAdd.imageWeb}
            style={{ height: 200, width: 200 }}
            className="brand-image"
            alt="image brand"
            loading="lazy"
          />}
        </form>
        <FormHelperText style={{ color: "#1565c0" }}>
          Dimensi Gambar 1000x1000px
        </FormHelperText>
        <FormHelperText style={{ color: "#f12147" }}>
          {errorValidasi.imageWeb}
        </FormHelperText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Gambar Mobile *
        </NormalText>
        <form>
          <input
            accept="image/*"
            id="contained-button-file"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, 'imageMobile')
            }
          />
          {dataAdd.imageMobile && <img
            src={dataAdd.imageMobile}
            style={{ height: 200, width: 200 }}
            className="brand-image"
            alt="image brand"
            loading="lazy"
          />}
        </form>
        <FormHelperText style={{ color: "#1565c0" }}>
          Dimensi Gambar 300x300px
        </FormHelperText>
        <FormHelperText style={{ color: "#f12147" }}>
          {errorValidasi.imageMobile}
        </FormHelperText>
        <NormalText textAlign="left" margin={"20px 0 5px 0"} fontSize={"14px"}>
          Status *
        </NormalText>
        <Switch
          checked={dataAdd.status}
          onChange={(e: any) =>
            setDataAdd({
              ...dataAdd,
              status: e.target.value,
            })
          }
        />
        <FormHelperText style={{ color: "#f12147" }}>
          {errorValidasi.status}
        </FormHelperText>
        <Box textAlign={"start"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            onClick={() => navigate("/products/categories")}
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="error"
          >
            Cancel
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
