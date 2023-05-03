import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import {
  IconButton,
  Grid,
  Stack,
  Card,
  Button,
  InputBase,
} from "@mui/material";
import { Delete, Edit, Search } from "@mui/icons-material";
import {
  getVouchers,
  ListVoucherResponseProps,
  deleteVoucher,
} from "src/redux/voucher";
import useRedux from "src/redux/useRedux";
import { NormalText } from "src/components/styled/text.styled";
import ConfirmationModal from "src/components/Modal/confirmation";
import checkPermission from "src/helper/checkPermission";

import { styled, alpha } from "@mui/material/styles";
import ListVoucher from "./listVoucher";
import { toast } from "react-toastify";

const VouchersPage = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [vouchers, setVouchers] = useState({} as ListVoucherResponseProps);
  const [offset, setOffset] = useState(1);
  const [limit, setLimit] = useState(5);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [idVoucher, setIdVoucher] = useState(0);
  const [openConfirmation, setOpenConfirmation] = useState(false);

  const columns = [
    {
      name: "Nama Voucher",
      selector: (row: any) => row.name,
      sortable: true,
      center: true,
    },
    {
      name: "Kode",
      selector: (row: any) => row.code,
      sortable: true,
      center: true,
    },
    {
      name: "Tipe Voucher",
      selector: (row: any) => row.voucherType,
      sortable: true,
      center: true,
    },
    {
      name: "Masa Berlaku (hari)",
      selector: (row: any) => row.expiryDay,
      sortable: true,
      center: true,
    },
    {
      name: "Status",
      center: true,
      sortable: true,
      cell: (row: any) => {
        return (
          <NormalText>
            {row.available ? "Tersedia" : "Tidak Tersedia"}
          </NormalText>
        );
      },
    },
    {
      name: "Action",
      center: true,
      cell: (row: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            {checkPermission("Voucher", "is_edit") && (
              <IconButton
                aria-label="edit"
                color="primary"
                onClick={() => {
                  navigate(`/products/vouchers/${row.id}/update`);
                }}
              >
                <Edit />
              </IconButton>
            )}
            <IconButton
              aria-label="search"
              color="warning"
              onClick={() => {
                navigate(`/products/vouchers/${row.id}/view`);
              }}
            >
              <Search />
            </IconButton>
            {checkPermission("Voucher", "is_delete") && (
              <IconButton
                aria-label="delete"
                color="error"
                onClick={() => handleDeleteVoucher(row.id)}
              >
                <Delete />
              </IconButton>
            )}
          </Grid>
        );
      },
    },
  ];

  const handleDeleteVoucher = (id: any) => {
    setIdVoucher(id);
    setOpenConfirmation(true);
  };

  const getAll = () => {
    setLoading(true);
    let dataObject = {
      offset: offset - 1,
      limit: limit,
      filter: filter,
    };
    thunkDispatch(getVouchers(dataObject))
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setVouchers(res.data);
          // setDataFirst(res.data.data);
          // setTotalData(
          //   res.data && res.data.meta && res.data.meta.total
          //     ? res.data.meta.total
          //     : 0
          // );
          setLoading(false);
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        setLoading(false);
        console.error(err);
      });
  };

  const handleDelete = () => {
    setLoading(true);
    thunkDispatch(deleteVoucher(idVoucher))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          toast.success("Berhasil menghapus voucher");
          setOpenConfirmation(!openConfirmation);
          getAll();
          setLoading(false);
        } else {
          toast.error("Gagal menghapus voucher!");
          setOpenConfirmation(!openConfirmation);
          setLoading(false);
        }
      })
      .catch((err) => {
        setOpenConfirmation(!openConfirmation);
        setLoading(false);

        console.error(err);
      });
  };

  useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  return (
    <MerchantLayout>
      <ConfirmationModal
        title="Konfirmasi"
        titleStyle={{ fontWeight: "bold" }}
        description="Apakah anda yakin ingin menghapus voucher ini?"
        open={openConfirmation}
        handleConfirm={() => handleDelete()}
        handleClose={() => setOpenConfirmation(!openConfirmation)}
      ></ConfirmationModal>
      <Card sx={{ padding: "2%" }}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          className="mb-2"
        >
          <NormalText fontWeight="bold" fontSize="18px">
            Voucher
          </NormalText>
          <Button
            sx={{
              textTransform: "none",
              background: "#007bff",
              color: "#ffffff",
              '&:hover': {
                backgroundColor: '#007bff',
                borderColor: '#007bff',
                boxShadow: 'none',
              },
            }}
            onClick={() => {
              navigate("/products/vouchers/create");
            }}
            disabled={checkPermission("Voucher", "is_add") ? false : true}
          >
            Tambah Voucher
          </Button>
        </Stack>

        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          margin={"0 0 2% 0"}
        >
          <SearchBox>
            <StyledInputBase
              placeholder={"Cari voucher"}
              inputProps={{ "aria-label": "search" }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </SearchBox>
        </Stack>

        <ListVoucher
          columns={columns}
          progressPending={loading}
          totalRow={
            vouchers && vouchers.meta && vouchers.meta.total
              ? vouchers.meta.total
              : 0
          }
          records={vouchers.data}
          paginationPerPage={limit}
          onChangePage={(page) => setOffset(page)}
          onChangeRowsPerPage={(currentRowsPerPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </Card>
    </MerchantLayout>
  );
};

export default VouchersPage;

const SearchBox = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "5px",
  border: "1px solid #e6e6e6",
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "25%",
  marginTop: "10px",
  [theme.breakpoints.down("sm")]: {
    marginTop: "10px",
    maxWidth: "unset",
    width: "100%",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  "& .MuiInputBase-input": {
    fontSize: "14px",
    padding: theme.spacing(1, 1, 1, 1),
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.down("sm")]: {
      maxWidth: "unset",
      width: "100%",
    },
  },
}));
