import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateVoucherProps,
  CreateVoucherState,
  ListVoucherState,
  ListVoucherProps,
  DetailVoucherState,
  UpdateVoucherState,
  UpdateVoucherProps,
  DeleteVoucherState,
} from "./types";
import ApiService from "src/services/ApiService";
import { getToken } from "src/helper/generalFunction";

export const getVouchers = createAsyncThunk(
  "vouchers/get",
  async (props: ListVoucherProps) => {
    try {
      const config = {
        headers: {
          token: getToken(),
        },
      };
      const response = await ApiService.get(
        `${process.env.REACT_APP_API_URL}/merchant/voucher?limit=${
          props.limit ?? 0
        }&offset=${props.offset ?? 0}${
          props.filter ? "&filter=" + props.filter : ""
        }`,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as ListVoucherState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as ListVoucherState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as ListVoucherState;
    }
  }
);

export const detailVoucher = createAsyncThunk(
  "voucher/detail",
  async (id: any) => {
    try {
      const config = {
        headers: {
          api_key: process.env.REACT_APP_API_KEY,
          token: getToken(),
          "Content-Type": "application/json",
        },
      };
      const response = await ApiService.get(
        `${process.env.REACT_APP_API_URL}/merchant/voucher/${id}`,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as DetailVoucherState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as DetailVoucherState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as DetailVoucherState;
    }
  }
);

export const createVoucher = createAsyncThunk(
  "voucher/create",
  async (props: CreateVoucherProps) => {
    try {
      const {
        value,
        purchasePrice,
        expiryDay,
        name,
        code,
        description,
        voucherType,
        valueText,
        howToUse,
      } = props;

      const config = {
        headers: {
          api_key: process.env.REACT_APP_API_KEY,
          token: getToken(),
          "Content-Type": "application/json",
        },
      };

      const body = {
        value: value,
        purchasePrice: purchasePrice,
        expiryDay: expiryDay,
        name: name,
        code: code,
        description: description,
        voucherType: voucherType,
        valueText: valueText,
        howToUse: howToUse,
      };

      const response = await ApiService.post(
        process.env.REACT_APP_API_URL + "/merchant/voucher/create",
        body,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as CreateVoucherState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as CreateVoucherState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as CreateVoucherState;
    }
  }
);

export const updateVoucher = createAsyncThunk(
  "voucher/update",
  async (props: UpdateVoucherProps) => {
    try {
      const {
        id,
        value,
        purchasePrice,
        expiryDay,
        name,
        code,
        description,
        voucherType,
        valueText,
        howToUse,
      } = props;

      const config = {
        headers: {
          api_key: process.env.REACT_APP_API_KEY,
          token: getToken(),
          "Content-Type": "application/json",
        },
      };

      const body = {
        value: value,
        purchasePrice: purchasePrice,
        expiryDay: expiryDay,
        name: name,
        code: code,
        description: description,
        voucherType: voucherType,
        valueText: valueText,
        howToUse: howToUse,
      };

      const response = await ApiService.post(
        process.env.REACT_APP_API_URL + `/merchant/voucher/edit/${id}`,
        body,
        config
      );

      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as UpdateVoucherState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as UpdateVoucherState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as UpdateVoucherState;
    }
  }
);

export const deleteVoucher = createAsyncThunk(
  "voucher/delete",
  async (id: any) => {
    try {
      const config = {
        headers: {
          api_key: process.env.REACT_APP_API_KEY,
          token: getToken(),
          "Content-Type": "application/json",
        },
      };

      const response = await ApiService.delete(
        process.env.REACT_APP_API_URL + `/merchant/voucher/delete/${id}`,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as DeleteVoucherState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as DeleteVoucherState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as DeleteVoucherState;
    }
  }
);
