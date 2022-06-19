import React from "react";
import { Stack, Autocomplete, TextField } from "@mui/material";
import { NormalText } from "src/components/styled/text.styled";
import useRedux from "src/redux/useRedux";
import { getAllStore, ListStoreData } from "src/redux/storelist";

interface FilterStoreProps {
  value: number;
  onChange: any;
}

const FilterStore = ({ value, onChange }: FilterStoreProps) => {
  const { thunkDispatch } = useRedux();
  const [stores, setStores] = React.useState<ListStoreData[]>();

  React.useEffect(() => {
    thunkDispatch(getAllStore({ limit: 0, offset: 0 }))
      .unwrap()
      .then((res) => {
        if (res && res.status === "success") {
          setStores(res.data.data);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <Stack direction={"column"} alignItems={"start"} spacing={1}>
      <NormalText textAlign="start" fontSize={"14px"}>
        Filter Berdasarkan Toko
      </NormalText>
      <Autocomplete
        id="combo-box-store-list"
        options={stores && stores.length > 0 ? stores : []}
        getOptionLabel={(option) => option.store_name || ""}
        onChange={(event: any, value: any) => {
          return onChange(value.id);
        }}
        disableClearable
        sx={{ width: "250px" }}
        defaultChecked
        renderInput={(params) => (
          <TextField
            {...params}
            style={{ fontSize: 12 }}
            size="small"
            placeholder="Pilih Toko"
            value={value}
          />
        )}
      />
    </Stack>
  );
};

export default FilterStore;
