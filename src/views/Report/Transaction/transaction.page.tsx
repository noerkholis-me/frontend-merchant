import React, { useState } from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import Tables from "src/components/Table/tableData";
import { Box, Stack, Grid } from "@mui/material";
import InputDate from "src/components/Inputs/DatePicker";
import { IconArrowDownCircle, IconArrowUpCircle } from "@tabler/icons";
import Dropdown from "src/components/Inputs/Dropdown";
import OrderGroups from "../layout";
import { formatCurrency } from "src/helper/generalFunction";

const TransactionReportPage = () => {
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(10);

  const [filterPayload, setFilterPayload] = React.useState({
    start_date: null,
    end_date: null,
    status: "",
  });

  React.useEffect(() => {}, [search, limit, offset]);

  const columns = [
    {
      name: "#ID Transaksi",
      selector: (row: any) => row.trx_id,
      sortable: true,
    },
    {
      name: "Tanggal",
      selector: (row: any) => row.date,
      sortable: true,
    },
    {
      name: "Tipe",
      selector: (row: any) => row.type,
      sortable: true,
    },
    {
      name: "Status",
      cell: (row: any) => {
        return row.status ? (
          <Stack direction={"row"} alignItems={"center"} spacing={1}>
            <IconArrowUpCircle color={"green"} />
            <NormalText color={"green"}>Masuk</NormalText>
          </Stack>
        ) : (
          <Stack direction={"row"} alignItems={"center"} spacing={1}>
            <IconArrowDownCircle color={"red"} />
            <NormalText color={"red"}>Keluar</NormalText>
          </Stack>
        );
      },
      sortable: false,
    },
    {
      name: "Total",
      cell: (row: any) => formatCurrency(Number(row.total)),
      sortable: false,
    },
  ];

  return (
    <MerchantLayout>
      <OrderGroups tabActive={1}>
        <Box
          sx={{ background: "white", borderRadius: "10px" }}
          padding={"20px"}
        >
          <NormalText fontSize="20px" fontWeight="bold" margin={"0 0 20px 0"}>
            Saldo anda: Rp. 46.000.000
          </NormalText>
          <Grid container>
            <Grid item md={2} xs={12} sm={12}>
              <NormalText fontSize="15px" fontWeight="bold">
                Pilih Tanggal
              </NormalText>
            </Grid>
            <Grid md={6}>
              <Stack direction={"row"} spacing={2} alignItems={"çenter"}>
                <InputDate
                  value={filterPayload.start_date}
                  onChange={(v: any) =>
                    setFilterPayload({ ...filterPayload, start_date: v })
                  }
                />
                <InputDate
                  value={filterPayload.end_date}
                  onChange={(v: any) =>
                    setFilterPayload({ ...filterPayload, end_date: v })
                  }
                />
              </Stack>
            </Grid>
          </Grid>
          <Grid container margin={"20px 0 0 0"}>
            <Grid item xs={12} sm={12} md={2}>
              <NormalText fontSize="15px" fontWeight="bold">
                Pilih Status
              </NormalText>
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Box width={"250px"}>
                <Dropdown
                  onChange={(e: any) =>
                    setFilterPayload({ ...filterPayload, status: e })
                  }
                  value={filterPayload.status}
                  options={[
                    { label: "Masuk", value: "Masuk" },
                    { label: "Keluar", value: "Keluar" },
                  ]}
                ></Dropdown>
              </Box>
            </Grid>
          </Grid>
          <Grid container margin={"20px 0 0 0"}>
            <Grid item xs={12} sm={12} md={2}></Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Button
                variant="primary"
                onClick={() => null}
              >
                Filter
              </Button>
              <Button
                variant="primary"
                background="#21a421 !important"
                margin="0 0 0 10px"
                onClick={() => null}
              >
                Download Excel
              </Button>
            </Grid>
          </Grid>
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
      </OrderGroups>
    </MerchantLayout>
  );
};

const dummy = [
  {
    trx_id: "A1230001",
    date: "10-12-2022 12:10",
    type: "Transaksi",
    status: true,
    total: 127000,
  },
  {
    trx_id: "A1230002",
    date: "11-12-2022 12:!2",
    type: "Penarikan Dana",
    status: false,
    total: 50000,
  },
  {
    trx_id: "A1230003",
    date: "11-12-2022 12:30",
    type: "Transaksi",
    status: true,
    total: 100000,
  },
];

export default TransactionReportPage;
