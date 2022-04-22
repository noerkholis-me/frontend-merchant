import React from "react";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { useNavigate } from "react-router-dom";
import Card from "src/components/Cards/card";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "src/components/styled/button.styled";
import TextField from "src/components/Inputs/TextField";
import Dropdown, { OptionProps } from "src/components/Inputs/Dropdown";
import { Stack, Switch } from "@mui/material";
import { ToastContainer, toast } from "react-toastify";

import useRedux from "src/redux/useRedux";
import { getAllStore, ListStoreData } from "src/redux/storelist";

const TableForm = () => {
  const navigate = useNavigate();
  const { thunkDispatch } = useRedux();
  const [isSubmit, setIsSubmit] = React.useState(false);
  const [stores, setStores] = React.useState<ListStoreData[]>();
  const [payload, setPayload] = React.useState({
    name: "",
    store_id: "",
    type: "",
    status: true,
  });

  const handleSubmit = () => {
    setIsSubmit(true);
    if (payload.type && payload.name && payload.store_id) {
      toast.success("Berhasil menambahkan meja");
      setTimeout(() => {
        navigate("/stores/table/list");
      }, 1500);
    } else {
      toast.warning("Silahkan cek kembali inputan anda!");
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
  }, []);

  return (
    <MerchantLayout>
      <ToastContainer />
      <Card>
        <NormalText fontWeight="bold" fontSize="20px" margin="0 0 20px 0">
          Tambah Meja Baru
        </NormalText>
        <TextField
          isRequired
          label={"Nama"}
          validationText={isSubmit && !payload.name ? "Nama wajib diisi" : ""}
          validationType={isSubmit && !payload.name ? "ERROR" : ""}
          value={payload.name}
          onChange={(e: any) => {
            setPayload({ ...payload, name: e.target.value });
          }}
        ></TextField>
        <Dropdown
          label={"Toko"}
          validationType={isSubmit && !payload.store_id ? "ERROR" : ""}
          validationText={"Toko wajib diisi"}
          isRequired
          options={
            stores && stores.length > 0
              ? stores.map((item) => {
                  return {
                    label: item.store_name,
                    value: item.id,
                  } as OptionProps;
                })
              : []
          }
          value={payload.store_id}
          onChange={(value: any) => {
            setPayload({ ...payload, store_id: value });
          }}
        />
        <Dropdown
          label={"Tipe"}
          validationType={isSubmit && !payload.type ? "ERROR" : ""}
          validationText={"Tipe meja wajib diisi"}
          isRequired
          options={[
            { label: "Small (1-2)", value: "SMALL" },
            { label: "Medium (3-5)", value: "MEDIUM" },
            { label: "Large (5-6)", value: "LARGE" },
          ]}
          value={payload.type}
          onChange={(value: any) => {
            setPayload({ ...payload, type: value });
          }}
        />
        <NormalText fontSize="12px">Status *</NormalText>
        <Switch value={payload.status} defaultChecked />
        <Stack direction={"row"} spacing={2} margin={"20px 0 20px 0"}>
          <Button
            variant="danger"
            onClick={() => navigate("/stores/table/list")}
          >
            Batal
          </Button>
          <Button variant="primary" onClick={() => handleSubmit()}>
            Simpan
          </Button>
        </Stack>
      </Card>
    </MerchantLayout>
  );
};

export default TableForm;
