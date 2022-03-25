import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "src/helper/generalFunction";
import Card from "src/components/Cards/card";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import TextField from "src/components/Inputs/TextField";
import Dropdown from "src/components/Inputs/Dropdown";
import { Stack, Box } from "@mui/material";

const DetailStorePage = () => {
  const navigate = useNavigate();
  const [payload, setPayload] = React.useState({
    name: "Toko Santai",
    address: "Bandung Raya No 1",
    province: 12310,
    city: 1,
    district: 1,
    subdistrict: 1,
  });

  React.useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, []);

  const provinces = [
    {
      value: 12310,
      label: "Jawa Barat",
    },
    {
      value: 12313,
      label: "Jawa Tengah",
    },
    {
      value: 12312,
      label: "Jawa Tenggara",
    },
  ];
  const cities = [
    {
      value: 1,
      label: "Bandung",
    },
    {
      value: 2,
      label: "Cimahi",
    },
    {
      value: 3,
      label: "Bogor",
    },
  ];
  const districts = [
    {
      value: 1,
      label: "Arcamanik",
    },
    {
      value: 2,
      label: "Palasari",
    },
    {
      value: 3,
      label: "Gede Bage",
    },
  ];
  const subdistricts = [
    {
      value: 1,
      label: "Andir",
    },
    {
      value: 2,
      label: "Majalaya",
    },
    {
      value: 3,
      label: "Ciparay",
    },
  ];

  return (
    <MerchantLayout>
      <Card>
        <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
          Detail Toko
        </NormalText>
        <TextField label={"Nama Toko"} isRequired value={payload.name} disabled></TextField>
        <TextField label={"Alamat"} isRequired value={payload.address} disabled></TextField>
        <Box width={"300px"}>
          <Dropdown
            disabled
            label={"Provinsi"}
            isRequired
            options={provinces}
            value={payload.province}
            onChange={(value: any) =>
              setPayload({ ...payload, province: value })
            }
          />
          <Dropdown
            disabled
            label={"Kota"}
            isRequired
            options={cities}
            value={payload.city}
            onChange={(value: any) => setPayload({ ...payload, city: value })}
          />
          <Dropdown
            disabled
            label={"Kecamatan"}
            isRequired
            options={districts}
            value={payload.district}
            onChange={(value: any) =>
              setPayload({ ...payload, district: value })
            }
          />
          <Dropdown
            disabled
            label={"Kelurahan"}
            isRequired
            options={subdistricts}
            value={payload.subdistrict}
            onChange={(value: any) =>
              setPayload({ ...payload, subdistrict: value })
            }
          />
        </Box>
        <TextField label={"URL Google Maps"} isRequired></TextField>
        <TextField label={"Latitude"} isRequired></TextField>
        <TextField label={"Longitude"} isRequired></TextField>
        <Stack direction={"row"} spacing={2} margin={"20px 0 20px 0"}>
          <Button
            variant="primary"
            onClick={() => navigate("/stores/store/list")}
          >
            Kembali
          </Button>
        </Stack>
      </Card>
    </MerchantLayout>
  );
};

export default DetailStorePage;
