import { createAsyncThunk } from "@reduxjs/toolkit";
import { TransactionState } from "./types";
import ApiService from "src/services/ApiService";
import { getToken } from "src/helper/generalFunction";

export interface TransactionListProps {
  offset?: number;
  limit?: number;
  store_id?: string | null;
  start_date?: string | null;
  end_date?: string;
  status?: 'IN' | 'OUT' | "";
}

export const getTransactions = createAsyncThunk(
  "transaction/get",
  async (props: TransactionListProps) => {
    try {
      const config = {
        headers: {
          token: getToken(),
        },
      };
      const response = await ApiService.get(
        `${process.env.REACT_APP_API_URL}/merchant/finance/transaction?limit=${props.limit ?? 0
        }&offset=${props.offset ?? 0}${props.start_date ? `&start_date=${props.start_date}` : ''}${props.end_date ? `&end_date=${props.end_date}` : ''}${props.store_id ? `&store_id=${props.store_id}` : ''}${props.status ? `&status=${props.status}` : ''}`,
        config
      );
      if (response && response.data) {
        console.log('ASDAS', response.data)
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as TransactionState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as TransactionState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as TransactionState;
    }
  }
);