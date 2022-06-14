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
import { formatCurrency, getToken } from "src/helper/generalFunction";
import useRedux from "src/redux/useRedux";
import {
  getTransactions,
  TransactionData,
  TransactionResponse,
} from "src/redux/transaction";
import moment from "moment";
import "moment/locale/id";
import axios, { AxiosRequestConfig } from "axios";
moment.locale("id");

const TransactionReportPage = () => {
  const { thunkDispatch } = useRedux();

  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(10);
  const [transactions, setTransactions] = useState<TransactionResponse>();
  const [filterPayload, setFilterPayload] = React.useState<{
    start_date?: string;
    end_date?: string;
    status?: "IN" | "OUT" | "";
  }>({
    start_date: undefined,
    end_date: undefined,
    status: "",
  });

  const handleExport = async () => {
    // Its important to set the 'Content-Type': 'blob' and responseType:'arraybuffer'.
    const headers = {
      "Content-Type": "blob",
      api_key: `${process.env.REACT_APP_API_KEY}`,
      token: getToken(),
    };
    const config: AxiosRequestConfig = {
      method: "GET",
      url: `${
        process.env.REACT_APP_API_URL
      }/merchant/finance/transaction/download?start_date=${moment(
        filterPayload.start_date
      ).format("YYYY-MM-DD")}&end_date=${moment(filterPayload.end_date).format(
        "YYYY-MM-DD"
      )}&status=${filterPayload.status}`,
      responseType: "arraybuffer",
      headers,
    };

    try {
      const response = await axios(config);
      const outputFilename = `Laporan Transaksi-${moment().format(
        "DD MMMM YYYY"
      )}.xlsx`;

      // If you want to download file automatically using link attribute.
      const url = URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", outputFilename);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert(error);
    }
  };

  const fetchTransactions = () => {
    setLoading(true);
    thunkDispatch(
      getTransactions({
        end_date: filterPayload.end_date
          ? moment(filterPayload.end_date).format("YYYY-MM-DD")
          : "",
        limit: limit,
        offset: offset,
        start_date: filterPayload.start_date
          ? moment(filterPayload.start_date).format("YYYY-MM-DD")
          : null,
        status: filterPayload.status,
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setLoading(false);
          setTransactions(res.data);
        }else {
          setLoading(false);
        }
      });
  };

  React.useEffect(() => {
    fetchTransactions();
  }, []);

  const columns = [
    {
      name: "#ID Transaksi",
      selector: (row: TransactionData) => row.reference_number,
      sortable: true,
    },
    {
      name: "Tanggal",
      selector: (row: TransactionData) => row.date,
      sortable: true,
    },
    {
      name: "Tipe",
      cell: (row: TransactionData) => {
        return row.transaction_type === "TRANSACTION"
          ? "Transaksi"
          : "Penarikan Dana";
      },
      sortable: true,
    },
    {
      name: "Status",
      cell: (row: TransactionData) => {
        return row.status ? (
          <Stack direction={"row"} alignItems={"center"} spacing={1}>
            <IconArrowDownCircle color={"green"} />
            <NormalText color={"green"}>Masuk</NormalText>
          </Stack>
        ) : (
          <Stack direction={"row"} alignItems={"center"} spacing={1}>
            <IconArrowUpCircle color={"red"} />
            <NormalText color={"red"}>Keluar</NormalText>
          </Stack>
        );
      },
    },
    {
      name: "Total",
      cell: (row: TransactionData) => formatCurrency(Number(row.amount)),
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
            Saldo anda:{" "}
            {transactions &&
              transactions.data &&
              transactions.data.active_balance &&
              formatCurrency(Number(transactions.data.active_balance))}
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
                  disableFuture
                  onChange={(v: any) =>
                    setFilterPayload({ ...filterPayload, start_date: v })
                  }
                />
                <InputDate
                  disableFuture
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
                    { label: "Masuk", value: "IN" },
                    { label: "Keluar", value: "OUT" },
                  ]}
                ></Dropdown>
              </Box>
            </Grid>
          </Grid>
          <Grid container margin={"20px 0 0 0"}>
            <Grid item xs={12} sm={12} md={2}></Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Button variant="primary" onClick={() => fetchTransactions()}>
                Filter
              </Button>
              <Button
                variant="primary"
                background="#21a421 !important"
                margin="0 0 0 10px"
                onClick={() => {
                  handleExport().then((res) => {
                    console.log("BLOG", res);
                  });
                }}
              >
                Download Excel
              </Button>
            </Grid>
          </Grid>
          <Tables
            progressPending={loading}
            hasContainer={false}
            records={
              transactions &&
              transactions.data &&
              transactions.data.transaction_responses &&
              transactions.data.transaction_responses.length > 0
                ? transactions.data.transaction_responses
                : []
            }
            columns={columns}
            totalRow={transactions ? transactions.meta.total : 0}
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
