import React, { useState, useEffect } from "react";
import { records } from "./dummy";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import Tables from "src/components/Table/tableData";
import { Button } from "src/components/styled/button.styled";
import { Switch, IconButton, Grid, Button as ButtonMUI, Box, Select, MenuItem } from "@mui/material";
import { Delete, Edit, Add, ArrowForwardIos, KeyboardArrowDown, Search } from "@mui/icons-material";
import { DeleteCategoryProps,
  getCategory,
  removeCategory,
  CategoryData,
  CategoryResponseProps } from "src/redux/category";
import useRedux from "src/redux/useRedux";
import PopUp from "src/components/Modal/modal";
import { NormalText } from "src/components/styled/text.styled";

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<CategoryResponseProps>(
    {} as CategoryResponseProps
  );
  const [offset, setOffset] = useState(1)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [loading , setLoading] = useState(true)
  const [openModal, setOpenModal] = useState(false);
  const [idUser, setIdUser] = useState(0);
  const [statusDel, setStatusDel] = useState('');
  const [status,setStatus] = useState("")
  const [showRowExpand, setShowRowExpand] = useState(false)

  const handleDeleteUser = (id : any) => {
    setIdUser(id);
    setOpenModal(true);
  }

  const columns = [
    {
      name: "Nama Kategori",
      selector: (row : any) => row.category_name,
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
      name: "Aksi",
      center: true,
      cell: (row : any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton aria-label="edit" color="primary" onClick={() => navigate('/products/categories/edit-categories', { state: { data: row, statusUrl: 'edit'}})}>
              <Edit />
            </IconButton>
            <IconButton aria-label="add" color="warning" onClick={() => navigate('/products/categories/add-sub-categories', { state: { data: row, status: 'add'}})}>
              <Add />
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
    storeState: { Auth, User },
  } = useRedux();

  const getAll = () => {
    let data = {
      filter: filter,
      limit: limit,
      offset: offset - 1,
    }
    thunkDispatch(
      getCategory(data))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setData(res.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
    setLoading(false);
  };

  React.useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  const handleDelete = () => {
    let dataDel = {
      category_id: idUser,
      access_token: Auth.data.access_token,
    }
    thunkDispatch(removeCategory(dataDel as DeleteCategoryProps))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setOpenModal(true);
          getAll();
          setStatusDel('success');
          setLoading(false);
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

  const ExpandedComponent = (row : any) => {
  return(
    <div>
      {row.data.subCategory.map((x: any, y: any) => {
        return(
         <Grid container spacing={2} style={{ margin: 10 }} key={y}>
          <Grid item 
            xs={6} 
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <span>{x.subcategory_name}</span>
          </Grid>
          <Grid item xs={2}>
            <Switch checked={x.is_active} disabled/>
          </Grid>
          <Grid item 
            xs={4} 
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton aria-label="edit" color="primary" onClick={() => navigate('/products/categories/edit-sub-categories', { state: { data: x, statusUrl: 'edit'}})}>
              <Edit />
            </IconButton>
            <IconButton aria-label="add" color="warning" onClick={() => navigate('/products/categories/view-sub-categories', { state: { data: x, status: 'view'}})}>
              <Search />
            </IconButton>
            <IconButton aria-label="delete" color="error" onClick={() => handleDeleteUser(row.id)}>
              <Delete />
            </IconButton>
          </Grid>
        </Grid>
      )})}
    </div>
  )};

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
          {statusDel ? 'Hapus Kategori' : 'Konfirmasi'}
        </NormalText>
        <NormalText textAlign="center" fontSize={"14px"} margin={"0 0 20px 0"}>
          {statusDel == 'success' ? 'Sukses menghapus kategori' : statusDel == 'failed' ? 'Gagal menghapus kategori' : 'Apakah anda yakin menghapus kategori?'}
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
          records={data.data}
          columns={columns}
          title="Daftar Kategori"
          isSearch={true}
          addButton={true}
          titleAdd="Tambah Kategori"
          onChangeSearch={(e) => setFilter(e.target.value)}
          valueSearch={filter}
          handleAddButton={() => navigate('/products/categories/add-categories', { state: { data: null, statusUrl: 'add'}})}
          progressPending={loading}
          paginationPerPage={limit}
          totalRow={records.length}
          onChangePage={(page) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage) => setLimit(currentRowsPerPage)}
          expandableRows={true}
          expandableRowDisabled={row => row.subCategory && row.subCategory.length != 0 ? false : true }
          expandableRowsComponent={ExpandedComponent}
          secondButton={
            <Button onClick={() => navigate('/products/categories/sequence')} variant="primary" width={"100%"} margin={"0 20px 0 0"}>
              Seqeunce
            </Button>
          }
        />
    </MerchantLayout>
  );
};

export default UserListPage;
