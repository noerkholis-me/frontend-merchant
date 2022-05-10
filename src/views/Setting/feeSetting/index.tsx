import React, { useState } from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import TextField from "src/components/Inputs/TextField";
import UserGroups from "../layout";
import { Stack, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import Tables from "src/components/Table/tableData";
import useRedux from "src/redux/useRedux";
import {
  getSandboxFeeConfig,
  getFeeSetting,
  PlatformFee,
  FeeSettingResponseProps,
  createFeeSetting,
  CreateFeeSettingTypes,
} from "src/redux/feesetting";
import { formatCurrency } from "src/helper/generalFunction";
import { toast, ToastContainer } from "react-toastify";

const FeeSettingPage = () => {
  const {
    thunkDispatch,
    storeState: {
      Auth: {
        data: {
          profile_data: { full_name },
        },
      },
    },
  } = useRedux();
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(10);
  const [platformFee, setPlatformFee] = useState<PlatformFee>();
  const [histories, setHistories] = useState<FeeSettingResponseProps>();
  const [payload, setPayload] = useState({
    tax: "",
    service: "",
    platform_fee_type: "",
    payment_fee_type: "",
    updated_by: "",
  });

  const fetchFeeSettings = () => {
    thunkDispatch(
      getFeeSetting({
        filter: search,
        limit: limit,
        offset: offset,
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          if (res.data.data.length > 0) {
            if (search === "" && offset === 0) {
              let current = res.data.data[0];
              setPayload({
                payment_fee_type: current.payment_fee_type,
                platform_fee_type: current.platform_fee_type,
                tax: String(current.tax),
                service: String(current.service),
                updated_by: current.updated_by,
              });
            }
          }
          setHistories(res.data);
          console.log("Fee Setting History", res.data.data);
        }
      });
  };

  React.useEffect(() => {
    thunkDispatch(getSandboxFeeConfig())
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setPlatformFee(res.data.data);
          console.log(res.data.data);
        }
      });
  }, []);

  React.useEffect(() => {
    fetchFeeSettings();
  }, [search, limit, offset]);

  const saveSetting = () => {
    if (full_name) {
      setPayload({ ...payload, updated_by: full_name });
    }

    let form: CreateFeeSettingTypes = {
      platform_fee_type: payload.platform_fee_type,
      payment_fee_type: payload.payment_fee_type,
      tax: Number(payload.tax),
      service: Number(payload.service),
      updated_by: payload.updated_by,
    };

    thunkDispatch(createFeeSetting(form))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          fetchFeeSettings();
          toast.success(res.data.message);
        }
      })
      .catch((e) => {
        if (e.response) {
          console.log("ERR RESPO", e);
        }
      });
  };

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
      selector: (row: any) => row.platform_fee_type,
      sortable: true,
    },
    {
      name: "Tipe Biaya Pembayaran",
      selector: (row: any) => row.payment_fee_type,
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
      <ToastContainer />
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
          <FormControlLabel value="SPLIT" control={<Radio />} label="Split" />
          <FormControlLabel value="OWNER" control={<Radio />} label="Owner" />
          <FormControlLabel
            value="CUSTOMER"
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
            value="SPLIT"
            control={<Radio />}
            label="Split"
            sx={{ fontSize: "12px" }}
          />
          <FormControlLabel value="OWNER" control={<Radio />} label="Owner" />
          <FormControlLabel
            value="CUSTOMER"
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
            Biaya Layanan
          </NormalText>
          <NormalText textAlign="start" fontWeight={"bold"} fontSize={"12px"}>
            {formatCurrency(
              platformFee && platformFee?.platform_fee
                ? Number(platformFee?.platform_fee)
                : 0
            )}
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
        <Button
          variant="primary"
          margin="20px 0 20px"
          onClick={() => saveSetting()}
        >
          Update
        </Button>
        <Tables
          hasContainer={false}
          isSearch={true}
          records={histories && histories.data ? histories.data : []}
          columns={columns}
          onChangeSearch={(e) => setSearch(e.target.value)}
          valueSearch={search}
          totalRow={
            histories && histories.meta && histories.meta.total
              ? histories.meta.total
              : 0
          }
          paginationPerPage={limit}
          onChangePage={(page) => setOffset(page - 1)}
          onChangeRowsPerPage={(currentRowsPerPage) =>
            setLimit(currentRowsPerPage)
          }
        />
      </UserGroups>
    </MerchantLayout>
  );
};

export default FeeSettingPage;
