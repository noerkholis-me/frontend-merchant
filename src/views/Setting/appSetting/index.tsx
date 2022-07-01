import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MerchantLayout from 'src/components/Layouts/MerchantLayout';
import {
  Box,
  Button as ButtonMUI,
  FormHelperText,
  Grid,
  Stack,
  CircularProgress,
} from '@mui/material';
import TextField from 'src/components/Inputs/TextField';
import UserGroups from '../layout';
import useRedux from 'src/redux/useRedux';
import { uploadImage } from 'src/helper/uploadFile';
import {
  getAppSetting,
  createAppSetting,
  updateAppSetting,
  AppSettingData,
} from 'src/redux/appsetting';
// import PopUp from "src/components/Modal/modal";
import { NormalText } from 'src/components/styled/text.styled';
import Confirmation from 'src/components/Modal/confirmation';
import { SketchPicker } from 'react-color';
import checkPermission from 'src/helper/checkPermission';
import styled from 'styled-components';

const UploadLabel = styled.label`
  width: 9%;
  height: 40px;
  background-color: white;
  color: black;
  padding: 10px;
  text-decoration: none;
  display: inline-block;
  font-size: 12px;
  border-radius: 2px;
  border: 1px solid #1985d2;
  text-align: center;
  &:hover {
    background-color: #1985d2;
    color: #fff;
  }
`;

const Page = () => {
  const navigate = useNavigate();
  const [displayPrimaryColorPicker, setDisplayPrimaryColorPicker] =
    useState(false);
  const [displaySecondaryColorPicker, setDisplaySecondaryColorPicker] =
    useState(false);
  const [loadingImg, setLoadingImg] = useState(false);
  const [loadingImgIcon, setLoadingImgIcon] = useState(false);
  const [data, setData] = useState({
    name: '',
    primaryColor: '#252525',
    secondaryColor: '#353535',
    appLogo: '',
    favIcon: '',
    thershold: 0,
  });

  const [openModal, setOpenModal] = useState(false);
  const [statusModal, setStatusModal] = useState('');
  const [dataFirst, setDataFirst] = useState<AppSettingData>();
  const [errorValidasi, setErrorValidasi] = useState({
    name: '',
    primaryColor: '',
    secondaryColor: '',
    appLogo: '',
    favIcon: '',
    thershold: '',
  });

  const {
    thunkDispatch,
    storeState: { Auth, AppSetting },
  } = useRedux();

  const handleClick = () => {
    setDisplayPrimaryColorPicker(!displayPrimaryColorPicker);
  };

  const handleClickSecondary = () => {
    setDisplaySecondaryColorPicker(!displaySecondaryColorPicker);
  };

  const handleClose = () => {
    setDisplayPrimaryColorPicker(false);
    setDisplaySecondaryColorPicker(false);
  };

  const getAll = () => {
    thunkDispatch(getAppSetting())
      .unwrap()
      .then(res => {
        if (res && res.status == 'success') {
          console.log(res.data.data);
          res.data.data &&
            setData({
              ...data,
              name: res.data.data.merchant_name ?? '',
              primaryColor: res.data.data.primary_color ?? '',
              secondaryColor: res.data.data.secondary_color ?? '',
              appLogo: res.data.data.app_logo ?? '',
              favIcon: res.data.data.favicon ?? '',
              thershold: res.data.data.threshold ?? '',
            });
          setDataFirst(res.data.data);
          // setData(res.data.data);
        }
      })
      .catch(err => {
        console.error(err);
      });
  };

  React.useEffect(() => {
    getAll();
    console.log('Auth', Auth);
  }, []);

  const handleImage = (e: any, data: string) => {
    if (e.target.files && e.target.files[0]) {
      let imageName = e.target.files[0];
      let fileSize =
        data === 'applogo'
          ? imageName.size / (1024 * 1024)
          : imageName.size / 1024;
      var img = new Image();
      img.src = window.URL.createObjectURL(imageName);
      img.onload = function () {
        var width = img.naturalWidth;
        var height = img.naturalHeight;
        var ValidHeight = data === 'applogo' ? 300 : 64;
        var ValidWidth = data === 'applogo' ? 300 : 64;
        if (
          data === 'applogo' &&
          (width > ValidWidth || height > ValidHeight || fileSize > 2)
        ) {
          setErrorValidasi({
            ...errorValidasi,
            appLogo: `Resolusi gambar maks. ${ValidHeight}x${ValidWidth} & ukuran maks. 2MB`,
          });
        } else if (
          data === 'favicon' &&
          (width > ValidWidth || height > ValidHeight || fileSize > 100)
        ) {
          setErrorValidasi({
            ...errorValidasi,
            favIcon: `Resolusi gambar maks. ${ValidHeight}x${ValidWidth} & ukuran maks. 100kb`,
          });
        } else {
          handleUploadFile(imageName, data).then((res: any) => {
            console.log('OK');
          });
          setErrorValidasi({
            ...errorValidasi,
            appLogo: '',
            favIcon: '',
          });
        }
      };
    }
  };

  const handleUploadFile = async (file: any, typeUpload: string) => {
    let nameUpload = typeUpload === 'applogo' ? 'appLogo' : 'favIcon';
    typeUpload === 'applogo' ? setLoadingImg(true) : setLoadingImgIcon(true);
    let formdata = new FormData();
    formdata.append('image_count', '1');
    formdata.append('image-1', file);
    await uploadImage(formdata, 'setting')
      .then(res => {
        if (res.status === 200) {
          setLoadingImg(false);
          setLoadingImgIcon(false);
          setData({
            ...data,
            [nameUpload]: res.data.data['image-1'],
          });
        }
        setLoadingImg(false);
        setLoadingImgIcon(false);
      })
      .catch(err => {
        setLoadingImg(false);
        setLoadingImgIcon(false);
        console.error(err);
        setErrorValidasi({
          ...errorValidasi,
          [nameUpload]: 'Gagal mengupload image',
        });
      });
  };

  const handleAdd = () => {
    let dataObject = {
      id: '',
      merchant_name: data.name,
      primary_color: data.primaryColor,
      secondary_color: data.secondaryColor,
      app_logo: data.appLogo,
      favicon: data.favIcon,
      threshold: data.thershold,
      is_deleted: false,
    };
    thunkDispatch(createAppSetting(dataObject))
      .unwrap()
      .then(res => {
        if (res && res.status == 'success') {
          getAll();
          setOpenModal(true);
          setStatusModal('success');
        } else {
          setOpenModal(true);
          setStatusModal('failed');
        }
      })
      .catch(err => {
        setStatusModal('failed');
        setOpenModal(true);
        console.error(err);
      });
  };

  const handleUpdate = () => {
    let dataObject = {
      id: dataFirst?.id ?? '',
      merchant_name: data.name,
      primary_color: data.primaryColor,
      secondary_color: data.secondaryColor,
      app_logo: data.appLogo,
      favicon: data.favIcon,
      threshold: data.thershold,
      is_deleted: false,
    };
    thunkDispatch(updateAppSetting(dataObject))
      .unwrap()
      .then(res => {
        if (res && res.status == 'success') {
          getAll();
          setOpenModal(true);
          setStatusModal('success');
        } else {
          setOpenModal(true);
          setStatusModal('failed');
        }
      })
      .catch(err => {
        setStatusModal('failed');
        setOpenModal(true);
        console.error(err);
      });
  };

  const handleValidate = () => {
    if (
      !data.name ||
      !data.primaryColor ||
      !data.secondaryColor ||
      !data.appLogo ||
      !data.thershold
    ) {
      setErrorValidasi({
        ...errorValidasi,
        name: !data.name ? 'Nama Merchant Wajib Diisi' : '',
        primaryColor: !data.primaryColor ? 'Primary Color Wajib Diisi' : '',
        secondaryColor: !data.secondaryColor
          ? 'Secondary Color Wajib Diisi'
          : '',
        appLogo: !data.appLogo ? 'App Logo Wajib Diisi' : '',
        favIcon: '',
        thershold: !data.thershold ? 'Thershold Wajib Diisi' : '',
      });
    } else if (data.name.length > 32) {
      setErrorValidasi({
        ...errorValidasi,
        name: data.name.length > 32 ? 'Maks 32 karakter nama merchant' : '',
        primaryColor: '',
        secondaryColor: '',
        appLogo: '',
        favIcon: '',
        thershold: '',
      });
    } else {
      setErrorValidasi({
        ...errorValidasi,
        name: '',
        primaryColor: '',
        secondaryColor: '',
        appLogo: '',
        favIcon: '',
        thershold: '',
      });
      dataFirst ? handleUpdate() : handleAdd();
    }
  };

  return (
    <MerchantLayout>
      <Confirmation
        handleConfirm={() => {
          if (statusModal === 'success') {
            getAll();
          }
          setOpenModal(false);
        }}
        open={openModal}
        handleClose={() => {
          setOpenModal(false);
        }}
        hasCancel={false}
        title={statusModal === 'success' ? 'Sukses' : 'Gagal'}
        description={
          statusModal === 'success'
            ? 'Berhasil menyimpan data app setting'
            : AppSetting?.error?.response?.data?.message
            ? AppSetting.error.response.data.message
            : 'Gagal menyimpan data, silahkan periksa kembali data anda'
        }></Confirmation>
      <UserGroups tabActive={0}>
        <NormalText
          textAlign="start"
          fontWeight={'bold'}
          fontSize={'18px'}
          margin={'10px 0 20px 0'}>
          Tampilan
        </NormalText>
        <TextField
          type={'text'}
          label={'Nama Merchant'}
          isRequired
          value={data.name}
          onChange={(event: any) =>
            setData({
              ...data,
              name: event.target.value,
            })
          }
          validationType={
            errorValidasi.name || data.name.length > 32 ? 'ERROR' : ''
          }
          validationText={errorValidasi.name}
          placeholder="Masukkan nama merchant anda"
        />
        <NormalText textAlign="left" margin={'20px 0 5px 0'} fontSize={'14px'}>
          Primary Color *
        </NormalText>
        <Grid direction="row" container sx={{ marginTop: '10px' }}>
          <Stack direction={'row'} alignItems={'center'}>
            <div
              style={{
                padding: '5px',
                background: '#fff',
                borderRadius: '1px',
                boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
                display: 'inline-block',
                cursor: 'pointer',
                height: '30px',
                margin: '0 20px 0 20px',
              }}
              onClick={() => handleClick()}>
              <div
                style={{
                  width: '36px',
                  height: '20px',
                  borderRadius: '2px',
                  background: data.primaryColor,
                }}
              />
            </div>
            {displayPrimaryColorPicker ? (
              <div style={{ position: 'absolute', zIndex: '2' }}>
                <div
                  style={{
                    position: 'fixed',
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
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
              type={'text'}
              label={''}
              isRequired
              value={data.primaryColor}
              onChange={(event: any) =>
                setData({
                  ...data,
                  primaryColor: event.target.value,
                })
              }
              style={{ height: '30px', width: '90px', margin: '5px 0 0 0px' }}
              validationType={errorValidasi.primaryColor ? 'ERROR' : ''}
              validationText={errorValidasi.primaryColor}
              placeholder="Masukkan primary color anda"
            />
          </Stack>
        </Grid>
        <NormalText textAlign="left" margin={'20px 0 5px 0'} fontSize={'14px'}>
          Secondary Color *
        </NormalText>
        <Grid direction="row" container>
          <Stack direction={'row'} alignItems={'center'}>
            <div
              style={{
                padding: '5px',
                background: '#fff',
                borderRadius: '1px',
                boxShadow: '0 0 0 1px rgba(0,0,0,.1)',
                display: 'inline-block',
                cursor: 'pointer',
                height: '30px',
                margin: '0 20px 0 20px',
              }}
              onClick={() => handleClickSecondary()}>
              <div
                style={{
                  width: '36px',
                  height: '20px',
                  borderRadius: '2px',
                  background: data.secondaryColor,
                }}
              />
            </div>
            {displaySecondaryColorPicker ? (
              <div style={{ position: 'absolute', zIndex: '2' }}>
                <div
                  style={{
                    position: 'fixed',
                    top: '0px',
                    right: '0px',
                    bottom: '0px',
                    left: '0px',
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
              type={'text'}
              label={''}
              style={{ height: '30px', width: '90px', margin: '5px 0 0 0px' }}
              isRequired
              value={data.secondaryColor}
              onChange={(event: any) =>
                setData({
                  ...data,
                  secondaryColor: event.target.value,
                })
              }
              validationType={errorValidasi.secondaryColor ? 'ERROR' : ''}
              validationText={errorValidasi.secondaryColor}
              placeholder="Masukkan secondary color anda"
            />
          </Stack>
        </Grid>
        <NormalText
          textAlign="start"
          fontWeight={'bold'}
          fontSize={'18px'}
          margin={'35px 0 20px 0'}>
          Gambar
        </NormalText>
        <NormalText textAlign="left" margin={'20px 0 5px 0'} fontSize={'14px'}>
          App Logo *
        </NormalText>
        <form>
          <UploadLabel
            htmlFor="appLogo"
            style={{
              backgroundColor: loadingImg ? '#ccc' : '',
              borderColor: loadingImg ? '#ccc' : '',
            }}>
            {loadingImg ? <CircularProgress size={15} /> : null}{' '}
            {loadingImg ? '' : 'Pilih Gambar'}
          </UploadLabel>
          <input
            accept="image/*"
            id="appLogo"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, 'applogo')}
            style={{ display: 'none' }}
          />
          {data.appLogo && (
            <img
              src={data.appLogo}
              style={{ height: 200, width: 200, marginLeft: '30px' }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
          )}
        </form>
        <FormHelperText style={{ color: '#1565c0' }}>
          Resolusi gambar maks. 300x300 Pixels {'&'} ukuran maks. 2MB
        </FormHelperText>
        <FormHelperText style={{ color: '#f12147' }}>
          {errorValidasi.appLogo}
        </FormHelperText>
        <NormalText textAlign="left" margin={'20px 0 5px 0'} fontSize={'14px'}>
          Favicon
        </NormalText>
        <form>
          <UploadLabel
            htmlFor="favicon"
            style={{
              backgroundColor: loadingImgIcon ? '#ccc' : '',
              borderColor: loadingImgIcon ? '#ccc' : '',
            }}>
            {loadingImg ? <CircularProgress size={15} /> : null}{' '}
            {loadingImg ? '' : 'Pilih Gambar'}
          </UploadLabel>
          <input
            accept="image/*"
            id="favicon"
            multiple
            type="file"
            onChange={(e: any) => handleImage(e, 'favicon')}
            style={{ display: 'none' }}
          />
          {data.favIcon && (
            <img
              src={data.favIcon}
              style={{ height: 65, width: 65, marginLeft: '30px' }}
              className="brand-image"
              alt="image brand"
              loading="lazy"
            />
          )}
        </form>
        <FormHelperText style={{ color: '#1565c0' }}>
          Resolusi gambar maks. 64x64 Pixels {'&'} ukuran maks. 100kb
        </FormHelperText>
        <FormHelperText style={{ color: '#f12147' }}>
          {errorValidasi.favIcon}
        </FormHelperText>
        <NormalText
          textAlign="start"
          fontWeight={'bold'}
          fontSize={'18px'}
          margin={'35px 0 20px 0'}>
          Radius Toko
        </NormalText>
        <TextField
          type={'number'}
          label={'Thesrhold'}
          isRequired
          value={data.thershold}
          onChange={(event: any) =>
            setData({
              ...data,
              thershold: event.target.value,
            })
          }
          validationType={errorValidasi.thershold ? 'ERROR' : ''}
          validationText={errorValidasi.name}
          placeholder="Masukkan thesrhold anda"
        />
        <Box textAlign={'start'} margin={'20px 0 0 0 '}>
          {((!dataFirst && checkPermission('App Setting', 'is_add')) ||
            (dataFirst && checkPermission('App Setting', 'is_edit'))) && (
            <ButtonMUI
              variant="contained"
              onClick={() => handleValidate()}
              sx={{ width: 100, height: 40 }}>
              Simpan
            </ButtonMUI>
          )}
        </Box>
      </UserGroups>
    </MerchantLayout>
  );
};

export default Page;
