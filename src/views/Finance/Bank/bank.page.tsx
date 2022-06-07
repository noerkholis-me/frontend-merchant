import React, { useState } from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import TextField from "src/components/Inputs/TextField";
import {
  Stack,
  RadioGroup,
  FormControlLabel,
  Radio,
  Switch,
} from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import Tables from "src/components/Table/tableData";
import { Box, IconButton } from "@mui/material";
import { Edit } from "@mui/icons-material";
import CurrencyFormat from "react-currency-format";

const BankPage = () => {
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(10);
  const [payload, setPayload] = useState({
    tax: "",
    service: "",
    platform_fee_type: "",
    payment_fee_type: "",
    updated_by: "",
  });

  React.useEffect(() => {}, [search, limit, offset]);

  const columns = [
    {
      name: "Bank",
      selector: (row: any) => row.bank_name,
      sortable: true,
    },
    {
      name: "No Rekening",
      selector: (row: any) => row.account,
      sortable: true,
    },
    {
      name: "Nama Rekening",
      selector: (row: any) => row.account_name,
      sortable: true,
    },
    {
      name: "Utama?",
      cell: (row: any) => {
        return <Switch checked={row.primary} onChange={() => null} />;
      },
      sortable: false,
    },
    {
      name: "Aksi",
      cell: (row: any) => {
        return (
          <IconButton
            aria-label="edit"
            color="primary"
            onClick={() => console.log(row.bank_name)}
          >
            <Edit />
          </IconButton>
        );
      },
      sortable: false,
    },
  ];

  return (
    <MerchantLayout>
      <Box sx={{ background: "white", borderRadius: "10px" }} padding={"20px"}>
        <NormalText fontSize="20px" fontWeight="bold" margin={"0 0 20px 0"}>
          Rekening Bank
        </NormalText>
        <TextField label={"Nama Rekening"} />
        <NormalText fontSize="12px">Nomor Rekening</NormalText>
        <CurrencyFormat
          customInput={TextField}
          value={""}
          onValueChange={(e: any) => {
            console.log("E", e);
          }}
        />
        <Stack direction={"row"} spacing={3} alignItems={"center"}>
          <NormalText textAlign="start" fontSize={"12px"} margin={"0 0 7px 0"}>
            Rekening Utama ?
          </NormalText>
          <RadioGroup
            row
            aria-labelledby="radio-group-account-primary"
            name="primary_accound"
            sx={{ fontSize: "20px" }}
            value={payload.platform_fee_type}
            onChange={(event: any) =>
              setPayload({
                ...payload,
                platform_fee_type: event.target.value,
              })
            }
          >
            <FormControlLabel
              value="SPLIT"
              control={<Radio />}
              label="Split"
              sx={{ fontSize: "11px" }}
            />
            <FormControlLabel value="OWNER" control={<Radio />} label="Owner" />
            <FormControlLabel
              value="CUSTOMER"
              control={<Radio />}
              label="Customer"
            />
          </RadioGroup>
        </Stack>
        <Button variant="primary" margin="20px 0 20px" onClick={() => null}>
          Tambah Rekening
        </Button>
        <Tables
          hasContainer={false}
          records={dummy}
          columns={columns}
          valueSearch={search}
          totalRow={dummy.length}
          paginationPerPage={limit}
          onChangePage={(page) => setOffset(page - 1)}
          onChangeRowsPerPage={(currentRowsPerPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </Box>
    </MerchantLayout>
  );
};

const dummy = [
  {
    bank_name: "BCA",
    account: "094754565",
    account_name: "Bakti Baktian",
    primary: true,
  },
  {
    bank_name: "BCA",
    account: "788485657",
    account_name: "Asri Bestie",
    primary: false,
  },
  {
    bank_name: "BCA",
    account: "348348934",
    account_name: "Andre Tauga",
    primary: false,
  },
];

export default BankPage;
