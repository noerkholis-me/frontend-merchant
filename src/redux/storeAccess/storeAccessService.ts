import { createAsyncThunk } from "@reduxjs/toolkit";
import { StoreAccessState, updateStoreAccessProps } from "./types";
import axios from "axios";
import { getToken } from "src/helper/generalFunction";

export interface ListStoreAccessProps {
  offset?: number;
  limit?: number;
  filter?: string;
}

export const getList = createAsyncThunk(
  "StoreAccess/list",
  async (props: ListStoreAccessProps) => {
    const config = {
      headers: {
        api_key: "Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e",
        token: getToken(),
      },
    };
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/merchant/assign/store/list?limit=${props.limit}&offset=${props.offset}&filter=${props.filter}`,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as StoreAccessState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as StoreAccessState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as StoreAccessState;
    }
  }
);

export const updateStatus = createAsyncThunk(
  "StoreAccess/update",
  async (props: updateStoreAccessProps) => {
    const config = {
      headers: {
        api_key: "Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e",
        token: getToken(),
      },
    };
    try {
      const response = await axios.put(
        `${process.env.REACT_APP_API_URL}/merchant/order/changestatus`,
        props.data,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as StoreAccessState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as StoreAccessState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as StoreAccessState;
    }
  }
);
