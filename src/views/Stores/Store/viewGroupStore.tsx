import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useRedux from "src/redux/useRedux";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { NormalText } from "src/components/styled/text.styled";
import {
  IconButton,
  Grid,
  Card,
  Box,
  Stack,
  InputBase,
  Dialog,
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import { Button } from "src/components/styled/button.styled";
import { showDetailGroupStore } from "src/redux/storelist";
import ViewMember from "./viewMember";
import UpdateMember from "./updateMember";
import { Delete, Edit } from "@mui/icons-material";
import QRCode from "qrcode.react";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";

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

const GroupStoreDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { thunkDispatch } = useRedux();
  const [filter, setFilter] = useState("");
  const [stores, setStores] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [payload, setPayload] = useState({
    id: Number(id),
    group_code: "",
    group_name: "",
    group_logo: "",
    address: "",
    address_type: "false",
    phone: "",
    province_id: 0,
    city_id: 0,
    suburb_id: 0,
    area_id: 0,
    url_gmap: "",
    store: [],
  });
  const [editMember, setEditMember] = useState(false);
  const [deleteId, setDeleteId] = useState(0);
  const [openQR, setOpenQR] = useState(false);

  const columns = [
    {
      name: "Nama Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
    },
    {
      name: "Alamat",
      selector: (row: any) => row.store_address,
      sortable: true,
      width: "15vw",
    },
    {
      name: "No. Telepon",
      selector: (row: any) => row.store_phone,
      sortable: true,
    },
  ];

  const columnsUpdate = [
    {
      name: "Nama Toko",
      selector: (row: any) => row.store_name,
      sortable: true,
    },
    {
      name: "Alamat",
      selector: (row: any) => row.store_address,
      sortable: true,
      width: "15vw",
    },
    {
      name: "No. Telepon",
      selector: (row: any) => row.store_phone,
      sortable: true,
    },
    {
      name: "Aksi",
      center: true,
      cell: (item: any) => {
        return (
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <IconButton
              aria-label="edit"
              color="warning"
              onClick={() => navigate(`/stores/store/view/${item.id}`)}
            >
              <Edit />
            </IconButton>
            <IconButton
              aria-label="delete"
              color="error"
              onClick={() => {
                // setDeleteId(item.id);
                // setOpen(!open);
              }}
            >
              <Delete />
            </IconButton>
          </Grid>
        );
      },
    },
  ];

  const data = [
    {
      store_name: "Berkah Jaya",
      store_address: "Jl. Mangku",
      store_phone: "0811414222",
    },
    {
      store_name: "Berkah Jaya",
      store_address: "Jl. Mangku",
      store_phone: "0811414222",
    },
    {
      store_name: "Berkah Jaya",
      store_address: "Jl. Mangku",
      store_phone: "0811414222",
    },
  ];

  const fetchDetail = () => {
    thunkDispatch(showDetailGroupStore(Number(id)))
      .unwrap()
      .then((res) => {
        let detail: any = { ...res?.data.data };
        detail.address_type = detail.address_type === true ? "true" : "false";
        detail.province_id =
          detail.address_type === "true" ? detail.province.id : 0;
        detail.city_id = detail.address_type === "true" ? detail.city.id : 0;
        detail.suburb_id =
          detail.address_type === "true" ? detail.suburb.id : 0;
        detail.area_id = detail.address_type === "true" ? detail.area.id : 0;
        detail.phone = detail.address_type === "true" ? detail.phone : "";
        detail.address = detail.address_type === "true" ? detail.address : "";
        setPayload(detail);
        detail.store ? setMembers(detail.store) : setMembers([]);
      });
  };

  const downloadQR = () => {
    var canvas = document.querySelector(
      "#qrcode > canvas"
    ) as HTMLCanvasElement;
    console.log(canvas);
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = `QR Group - ${
      payload && payload.group_name ? payload.group_name : "Code"
    }.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  useEffect(() => {
    fetchDetail();
  }, []);

  return (
    <MerchantLayout>
      <Dialog open={openQR} onClose={() => setOpenQR(false)}>
        <Stack
          height={"100%"}
          width={"100%"}
          direction={"column"}
          alignItems={"center"}
          justifyContent={"flex-start"}
          position={"relative"}
        >
          <IconButton
            aria-label="close"
            sx={{ color: "#000000", position: "absolute", right: 0 }}
            onClick={() => setOpenQR(false)}
          >
            <CloseIcon />
          </IconButton>
          <Stack
            direction={"column"}
            alignItems={"center"}
            width={"100%"}
            padding={3}
          >
            <NormalText fontWeight="700" fontSize="14px">
              QR Code Group
            </NormalText>
            <NormalText fontWeight="700" fontSize="20px">
              {payload.group_name}
            </NormalText>
          </Stack>

          <Stack direction={"row"} justifyContent={"center"}>
            <div id="qrcode">
              <QRCode
                value={
                  process.env.REACT_APP_API_URL +
                  "/qr-group/" +
                  payload.group_code
                }
                size={300}
                level={"H"}
                renderAs={"canvas"}
                includeMargin={true}
              />
            </div>
          </Stack>

          <Stack
            direction={"row"}
            paddingX={2}
            paddingY={2}
            justifyContent={"center"}
          >
            <Button variant="primary" onClick={downloadQR} width="100%">
              <Stack
                direction={"row"}
                justifyContent={"center"}
                alignItems={"center"}
              >
                <DownloadIcon className="mr-2" />
                <NormalText fontSize="16px" fontWeight="700">
                  Download QR Group
                </NormalText>
              </Stack>
            </Button>
          </Stack>
        </Stack>
      </Dialog>

      <Card sx={{ padding: "2%" }}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            position: "relative",
            margin: "0 0 2% 0",
            padding: "0 0 1% 0",
          }}
        >
          <NormalText fontWeight="bold" fontSize="20px">
            {payload.group_name}
          </NormalText>
          <Stack direction={"row"}>
            <Button
              variant="primary"
              className="mr-3"
              onClick={() => setOpenQR(true)}
            >
              QR Group
            </Button>
            <Button variant="primary" onClick={() => setEditMember(true)}>
              Atur Anggota
            </Button>
            {/* <Button variant="primary" >
              Tambah Anggota
            </Button> */}
          </Stack>
        </Stack>

        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          margin={"0 0 2% 0"}
        >
          <SearchBox>
            <StyledInputBase
              placeholder="Cari toko..."
              inputProps={{ "aria-label": "search" }}
              value={filter}
              onChange={(e: any) => setFilter(e.target.value)}
            />
          </SearchBox>
        </Stack>

        <Stack>
          {editMember ? (
            <UpdateMember
              records={members}
              columns={columnsUpdate}
              onChangePage={(page) => setPage(page)}
            ></UpdateMember>
          ) : (
            <ViewMember
              records={members}
              columns={columns}
              onChangePage={(page) => setPage(page)}
            ></ViewMember>
          )}
          {/* <ListStore
            records={members}
            columns={columns}
            totalRow={0}
            onChangePage={(page) => setPage(page)}
          /> */}
        </Stack>
        
        <Stack direction={"row"} justifyContent={"flex-start"}>
          {editMember === true ? (
            <Button onClick={() => setEditMember(false)}>Kembali</Button>
          ) : (
            <Button onClick={() => navigate('/stores/store/list')}>Kembali</Button>
          )}

        </Stack>
      </Card>
    </MerchantLayout>
  );
};

export default GroupStoreDetail;
