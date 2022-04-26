import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import TextField from "src/components/Inputs/TextField";
import UserGroups from "../layout";
import { Stack, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import Tables from "src/components/Table/tableData";

const FeeSettingPage = () => {
  const navigate = useNavigate();
  const [payload, setPayload] = useState({
    tax: "",
    service: "",
    platform_fee_type: "",
    payment_fee_type: "",
  });

  const columns = [
    {
      name: "#",
      selector: (row: any, index: number) => index + 1,
      sortable: true,
    },
    {
      name: "Tanggal",
      selector: (row: any) => row.date,
      sortable: true,
    },
    {
      name: "Pajak (%)",
      selector: (row: any) => row.tax,
      sortable: true,
    },
    {
      name: "Biaya Layanan (%)",
      selector: (row: any) => row.service,
      sortable: true,
    },
    {
      name: "Tipe Biaya Platform",
      selector: (row: any) => row.platform_fee,
      sortable: true,
    },
    {
      name: "Tipe Biaya Pembayaran",
      selector: (row: any) => row.payment_fee,
      sortable: true,
    },
    {
      name: "Diupdate Oleh",
      selector: (row: any) => row.updated_by,
      sortable: true,
    },
  ];

  return (
    <MerchantLayout>
      <UserGroups tabActive={1}>
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"10px 0 20px 0"}
        >
          Pajak {"&"} Biaya Layanan
        </NormalText>
        <TextField
          type={"number"}
          label={"Pajak (%)"}
          value={payload.tax}
          onChange={(event: any) =>
            setPayload({
              ...payload,
              tax: event.target.value,
            })
          }
          placeholder=""
        />
        <TextField
          type={"number"}
          label={"Biaya Layanan (%)"}
          value={payload.service}
          onChange={(event: any) =>
            setPayload({
              ...payload,
              service: event.target.value,
            })
          }
          placeholder=""
        />
        <hr />
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"10px 0 20px 0"}
        >
          Tipe Biaya
        </NormalText>
        <NormalText textAlign="start" fontSize={"12px"} margin={"0 0 20px 0"}>
          Tipe Biaya Pembayaran
        </NormalText>
        <RadioGroup
          row
          aria-labelledby="demo-row-radio-buttons-group-label"
          name="row-radio-buttons-group"
          value={payload.payment_fee_type}
          onChange={(event: any) =>
            setPayload({
              ...payload,
              payment_fee_type: event.target.value,
            })
          }
        >
          <FormControlLabel value="split" control={<Radio />} label="Split" />
          <FormControlLabel value="owner" control={<Radio />} label="Owner" />
          <FormControlLabel
            value="customer"
            control={<Radio />}
            label="Customer"
          />
        </RadioGroup>
        <NormalText textAlign="start" fontSize={"12px"} margin={"0 0 20px 0"}>
          Tipe Biaya Platform
        </NormalText>
        <RadioGroup
          row
          aria-labelledby="demo-row-radio-buttons-group-label"
          name="row-radio-buttons-group"
          value={payload.platform_fee_type}
          onChange={(event: any) =>
            setPayload({
              ...payload,
              platform_fee_type: event.target.value,
            })
          }
        >
          <FormControlLabel
            value="split"
            control={<Radio />}
            label="Split"
            sx={{ fontSize: "12px" }}
          />
          <FormControlLabel value="owner" control={<Radio />} label="Owner" />
          <FormControlLabel
            value="customer"
            control={<Radio />}
            label="Customer"
          />
        </RadioGroup>
        <hr />
        <NormalText
          textAlign="start"
          fontWeight={"bold"}
          fontSize={"18px"}
          margin={"10px 0 20px 0"}
        >
          Informasi Biaya
        </NormalText>
        <Stack direction={"row"} spacing={4}>
          <NormalText textAlign="start" fontWeight="bold" fontSize={"12px"}>
            Biaya Layanan (Rp)
          </NormalText>
          <NormalText textAlign="start" fontWeight={"bold"} fontSize={"12px"}>
            5.000
          </NormalText>
        </Stack>
        <Stack direction={"row"} spacing={4} margin={"20px 0 0 0"}>
          <NormalText textAlign="start" fontWeight="bold" fontSize={"12px"}>
            Biaya Pembayaran
          </NormalText>
          <NormalText
            textAlign="start"
            fontWeight={"bold"}
            fontSize={"12px"}
            color={"#116ff3"}
            isPressable
            onClick={() => {
              window.open("https://www.xendit.co/id/biaya/");
            }}
          >
            Klik link berikut
          </NormalText>
        </Stack>
        <Button variant="primary" margin="20px 0 20px">
          Update
        </Button>
        <Tables
          hasContainer={false}
          isSearch={true}
          records={histories}
          columns={columns}
        />
      </UserGroups>
    </MerchantLayout>
  );
};

const histories = [
  {
    date: "10-01-2022 09:33:23",
    tax: 10,
    service: 5,
    platform_fee: "Split",
    payment_fee: "Split",
    updated_by: "Admmin",
  },
  {
    date: "10-01-2022 10:33:23",
    tax: 10,
    service: 25,
    platform_fee: "Split",
    payment_fee: "Split",
    updated_by: "Admmin",
  },
  {
    date: "12-01-2022 12:33:23",
    tax: 10,
    service: 15,
    platform_fee: "Owner",
    payment_fee: "Split",
    updated_by: "Admmin",
  },
];

export default FeeSettingPage;
