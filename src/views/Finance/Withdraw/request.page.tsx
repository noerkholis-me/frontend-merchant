import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { Box, Autocomplete, TextField, Stack } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import { getAllStore, ListStoreData } from "src/redux/storelist";
import { getAllBanks, BankTypes } from "src/redux/bank";
import { getActiveBalance } from "src/redux/transaction";
import { createRequestWithdraw } from "src/redux/withdraw";
import useRedux from "src/redux/useRedux";
import CurrencyFormat from "react-currency-format";
import TextInput from "src/components/Inputs/TextField";
import { formatCurrency } from "src/helper/generalFunction";
import { Button } from "src/components/styled/button.styled";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import checkPermission from "src/helper/checkPermission";

const RequestWithdrawPage = () => {
  const navigate = useNavigate();
  const {
    thunkDispatch,
    storeState: {
      Auth: {
        status,
        data: { user_type },
      },
      AppOption: { selected_store },
    },
  } = useRedux();
  const [stores, setStores] = React.useState<ListStoreData[]>();
  const [banks, setBanks] = React.useState<BankTypes[]>();
  const [submit, setSubmit] = React.useState(false);
  const [balances, setBalances] = React.useState({
    active: "",
    total_balance: "",
  });
  const [payload, setPayload] = React.useState({
    store_id: "",
    account_number: "",
    amount: "",
  });

  const validate = () => {
    setSubmit(true);
    if (
      payload.store_id &&
      payload.account_number &&
      payload.amount &&
      Number(payload.amount) >= 10000 &&
      Number(payload.amount) <=
        Number(
          user_type === "merchant" ? balances.total_balance : balances.active
        )
    ) {
      return true;
    } else {
      console.log(
        "KURANG",
        balances.total_balance,
        balances.active,
        "CCC",
        user_type === "merchant" ? balances.total_balance : balances.active,
        "AMOUTN",
        payload.amount
      );
      return false;
    }
  };

  const handleSubmit = () => {
    if (validate()) {
      thunkDispatch(
        createRequestWithdraw({
          store_id: Number(payload.store_id),
          amount: Number(payload.amount),
          account_number: Number(payload.account_number),
        })
      )
        .unwrap()
        .then((res) => {
          if (res && res.status === "success") {
            toast.success(res.data.message);
            setTimeout(() => {
              navigate("/finance/withdraw");
            }, 1000);
          }
        })
        .catch((err) => {
          console.log("ERR", err);
        });
    }
  };

  React.useEffect(() => {
    thunkDispatch(getAllStore({ offset: 0, limit: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setStores(res.data.data);
        }
      });

    thunkDispatch(getAllBanks({ limit: 0, offset: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setBanks(res.data.data);
        }
      });
  }, []);

  React.useEffect(() => {
    let storeId = "";
    if (
      status &&
      status === "success" &&
      user_type &&
      user_type !== "merchant"
    ) {
      setPayload({ ...payload, store_id: String(selected_store.id) });
      storeId = String(
        selected_store && selected_store.id ? selected_store.id : ""
      );
    } else {
      storeId = payload.store_id;
    }
    thunkDispatch(getActiveBalance(storeId))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setBalances({
            active: res.data.data.active_balance,
            total_balance: res.data.data.total_active_balance,
          });
        }
      });
  }, [payload.store_id, selected_store]);

  return (
    <MerchantLayout>
      <ToastContainer />
      <Box sx={{ background: "white", borderRadius: "10px" }} padding={"20px"}>
        {checkPermission("Withdraw", "is_add") ? (
          <Box>
            <NormalText
              fontSize={"20px"}
              fontWeight={"bold"}
              margin={"0 0 30px 0"}
            >
              Request Penarikan Dana
            </NormalText>
            <NormalText fontSize={"14px"} fontWeight={"bold"}>
              Saldo Sekarang
            </NormalText>
            <NormalText
              fontSize={"15px"}
              fontWeight={"bold"}
              margin={"10px 0 10px 0"}
            >
              {status &&
              status === "success" &&
              user_type &&
              user_type === "merchant"
                ? formatCurrency(Number(balances.total_balance ?? 0))
                : formatCurrency(Number(balances.active ?? 0))}
            </NormalText>
            <NormalText fontSize={"14px"} fontWeight={"bold"}>
              Notes:
            </NormalText>
            <ol>
              <li>Minimal Penarikan dana adalah 10.000</li>
              <li>Charging fee untuk BCA sebesar Rp. 0</li>
              <li>Charging fee untuk Bank Lain sebesar Rp. 6.500</li>
              <li>Penarikan dana akan diproses maksimal 1x24 jam</li>
            </ol>
            <Box>
              {status &&
                status === "success" &&
                user_type &&
                user_type === "merchant" && (
                  <>
                    <NormalText fontSize={"12px"} margin={"0 0 5px 0"}>
                      Pilih Toko*
                    </NormalText>
                    <Autocomplete
                      id="combo-box-store-list"
                      options={stores && stores.length > 0 ? stores : []}
                      getOptionLabel={(option) => option.store_name || ""}
                      onChange={(event: any, value: any) =>
                        setPayload({ ...payload, store_id: value.id })
                      }
                      disableClearable
                      sx={{ width: "100%" }}
                      defaultChecked
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          style={{ fontSize: 12 }}
                          size="small"
                          placeholder="Pilih Toko"
                          value={payload.store_id}
                          defaultValue={payload.store_id}
                        />
                      )}
                    />
                    {submit && !payload.store_id && (
                      <NormalText color={"red"} fontSize={"10px"}>
                        Toko wajib diisi
                      </NormalText>
                    )}
                  </>
                )}
              <NormalText fontSize={"12px"} margin={"10px 0 5px 0"}>
                Nomor Rekening*
              </NormalText>
              <Autocomplete
                id="combo-box-store-list"
                options={banks && banks.length > 0 ? banks : []}
                getOptionLabel={(option) =>
                  `${option.bank_name} - ${option.account_number} - ${option.account_name}` ||
                  ""
                }
                onChange={(event: any, value: any) =>
                  setPayload({
                    ...payload,
                    account_number: value.account_number,
                  })
                }
                disableClearable
                sx={{ width: "100%" }}
                defaultChecked
                renderInput={(params) => (
                  <TextField
                    {...params}
                    style={{ fontSize: 12 }}
                    size="small"
                    placeholder="Pilih Bank"
                    value={payload.account_number}
                    defaultValue={payload.account_number}
                  />
                )}
              />
              {submit && !payload.account_number && (
                <NormalText color={"red"} fontSize={"10px"}>
                  Nomor rekening wajib diisi
                </NormalText>
              )}
              <NormalText fontSize={"12px"} margin={"10px 0 5px 0"}>
                Nominal (Rp)*
              </NormalText>
              <CurrencyFormat
                thousandSeparator
                customInput={TextInput}
                onValueChange={(e: any) => {
                  setPayload({ ...payload, amount: e.value });
                }}
              />
              {Number(payload.amount) >
              Number(
                user_type === "merchant"
                  ? balances.total_balance
                  : balances.active
              ) ? (
                <NormalText color={"red"} fontSize={"10px"}>
                  Nominal tidak boleh melebihi saldo
                </NormalText>
              ) : submit && Number(payload.amount) < 10000 ? (
                <NormalText color={"red"} fontSize={"10px"}>
                  Minimal penarikan dana Rp. 10.000
                </NormalText>
              ) : submit && !payload.amount ? (
                <NormalText color={"red"} fontSize={"10px"}>
                  Silahkan isi nominal
                </NormalText>
              ) : (
                <></>
              )}
              <Stack direction={"row"} spacing={2} margin={"10px 0 0 0"}>
                <Button
                  variant="danger"
                  onClick={() => navigate("/finance/withdraw")}
                >
                  Batal
                </Button>
                <Button variant="primary" onClick={() => handleSubmit()}>
                  Buat Permintaan
                </Button>
              </Stack>
            </Box>
          </Box>
        ) : (
          <NormalText margin={"40px 0"} textAlign={"center"}>
            Kamu tidak mempunyai akses!
          </NormalText>
        )}
      </Box>
    </MerchantLayout>
  );
};

export default RequestWithdrawPage;
