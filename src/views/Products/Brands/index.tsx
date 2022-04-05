import React, { useState, useEffect } from "react";
import { records } from "./dummy";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import { Switch, IconButton, Grid, Button as ButtonMUI, Box, FormControl, Select, MenuItem } from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import { DeleteBrandProps,
  getBrand,
  removeBrand,
  BrandData,
  BrandResponseProps } from "src/redux/brands";
import { deleteUser } from "src/redux/deleteUser";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";
import IconSandboxSmall from "src/assets/media/icons/ic-sandbox-small.svg";

const statusFilter = [
  {
    id : 1, 
    label : 'Aktif',
  },
  {
    id : 0,
    label : 'Non Aktif'
  }
]

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<BrandData[]>([]);
  const [dataFirst, setDataFirst] = useState<BrandData[]>([]);
  const [offset, setOffset] = useState(1)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [loading , setLoading] = useState(true)
  const [openModal, setOpenModal] = useState(false);
  const [idUser, setIdUser] = useState(0);
  const [statusDel, setStatusDel] = useState('');
  const [status,setStatus] = useState("")
  const [totalData, setTotalData] = useState(0);

  const handleDeleteUser = (id : any) => {
    setIdUser(id);
    setOpenModal(true);
  }

  const columns = [
    {
      name: "Brand Name",
      selector: (row : any) => row.brand_name,
      sortable: true,
      center: true,
    },
    {
      name: "Image",
      selector: (row : any) => {
        return <img src={row.image_web} className="brand-image" alt='image brand' loading="lazy"/>
      },
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      selector: "is_active",
      center: true,
      cell: (row : any) => {
        return <Switch checked={row.is_active} disabled/>;
      },
    },
    {
      name: "Action",
      center: true,
      cell: (row : any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton aria-label="edit" color="primary" onClick={() => navigate('/products/brands/edit-brands', { state: { data: row, statusUrl: 'edit'}})}>
              <Edit />
            </IconButton>
            <IconButton aria-label="search" color="warning" onClick={() => navigate('/products/brands/view-brands', { state: { data: row, status: 'view'}})}>
              <Search />
            </IconButton>
            <IconButton aria-label="delete" color="error" onClick={() => handleDeleteUser(row.id)}>
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const {
    thunkDispatch,
    storeState: { Auth, Brand },
  } = useRedux();

  const getAll = () => {
    let dataObject = {
      offset: offset - 1,
      limit: limit,
      filter: filter,
    };
    thunkDispatch(getBrand(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setData(res.data.data);
          setDataFirst(res.data.data);
          setTotalData(res.data && res.data.meta && res.data.meta.total ? res.data.meta.total : 0)
        }
      })
      .catch((err) => {
        console.error(err);
      });
    // if(Brand.data && Brand.data.data) setData(Brand.data.data)
    setLoading(false);
  };

  React.useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  const handleDelete = () => {
    let dataDelete = {
      brand_id: idUser,
      access_token: Auth.data.access_token,
    };
    thunkDispatch(removeBrand(dataDelete as DeleteBrandProps))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setOpenModal(true);
          getAll();
          setStatusDel('success');
          setLoading(false);
        } else {
          setLoading(false);
          setOpenModal(true);
          setStatusDel("failed");
        }
      })
      .catch((err) => {
        setLoading(false);
        setStatusDel('failed');
        console.error(err);
      });
    setLoading(false);
  }

  useEffect(() => {
    getAll()
  }, []);

  const Filter = (val:any) => {
    let tempVal = val ? val == 1 ? true : false : null;
    let res = tempVal && dataFirst.length != 0 ? dataFirst.filter((word: any) => word.is_active == tempVal) : dataFirst;
    setData(res);
    setStatus(val)
  }

  return (
    <MerchantLayout>
      <PopUp open={openModal} handleClose={() => {
        setOpenModal(!openModal)
        setStatusDel('')
        }}>
        <NormalText
          textAlign="center"
          fontWeight={"bold"}
          fontSize={"20px"}
          margin={"0 0 20px 0"}
        >
          {statusDel ? 'Hapus Brand' : 'Konfirmasi'}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusDel == 'success' ? 'Sukses menghapsu brand' : statusDel == 'failed' ? 
          Brand?.error?.response?.data?.message ? <span>{Brand.error.response.data.message}</span> :
          'Gagal menghapus brand' : 'Apakah anda yakin menghapus brand?'}
        </NormalText>
        {statusDel ? 
        <Box textAlign={"center"} margin={"20px 0 0 0 "}>
              <ButtonMUI
              variant="contained"
              onClick={() => {
                setOpenModal(!openModal)
                setStatusDel('')
              }}
              sx={{ width: 100, height: 40, marginRight: 3 }}
              color="error"
            >
              Ok
            </ButtonMUI>
        </Box>
        :
        <Box textAlign={"center"} margin={"20px 0 0 0 "}>
          <ButtonMUI
            variant="contained"
            onClick={() => {
              setOpenModal(!openModal)
              setStatusDel('')
            }}
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="error"
          >
            Tidak
          </ButtonMUI>
          <ButtonMUI
            variant="contained"
            onClick={() => handleDelete()}
            sx={{ width: 100, height: 40, marginRight: 3 }}
            color="primary"
          >
            Ya
          </ButtonMUI>
        </Box>
        }
      </PopUp>
      <Tables
          records={data}
          columns={columns}
          title="Daftar Brand"
          isSearch={true}
          addButton={true}
          titleAdd="Tambah Brand"
          onChangeSearch={(e) => setFilter(e.target.value)}
          valueSearch={filter}
          handleAddButton={() => navigate('/products/brands/add-brands', { state: { data: null, statusUrl: 'add'}})}
          progressPending={loading}
          paginationPerPage={limit}
          totalRow={totalData}
          onChangePage={(page) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage) => setLimit(currentRowsPerPage)}
          filter={
          <div style={{ flexDirection : 'row', width : '100%' , display : 'flex', marginBottom : 10}}>
            <NormalText
                textAlign="start"
                fontSize={"16px"}
                margin={"0 20px 20px 0"}
              >
                Filter Status
              </NormalText>
              <FormControl sx={{ minWidth: 250 }}>
                <Select
                  value={status}
                  onChange={(e) => Filter(e.target.value)}
                  displayEmpty
                  inputProps={{ 'aria-label': 'Without label' }}
                  sx={{ height : 40}}
                >
                  <MenuItem value="">
                    <em>Pilih Status</em>
                  </MenuItem>
                  {statusFilter.map((value,index) => {
                    return(
                      <MenuItem value={value.id}>{value.label}</MenuItem>
                    )} 
                  )}
                </Select>
              </FormControl>
          </div>
          }
        />
    </MerchantLayout>
  );
};

export default UserListPage;
