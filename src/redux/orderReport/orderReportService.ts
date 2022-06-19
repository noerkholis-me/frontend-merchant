import { createAsyncThunk } from "@reduxjs/toolkit";
import { OrderReportState } from "./types";
import axios from "axios";
import { getToken } from "src/helper/generalFunction";

export interface ListOrderProps {
  offset?: number;
  limit?: number;
  status_order?: string;
  start_date?: any;
  end_date?: any;
  store_id?: string;
}

export const getList = createAsyncThunk(
  "orderReport/list",
  async (props: ListOrderProps) => {
    const config = {
      headers: {
        api_key: "Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e",
        token: getToken(),
      },
    };
    let url = props.status_order
      ? `/merchant/order/reports/data?limit=${props.limit}&offset=${props.offset}&status_order=${props.status_order}&start_date=${props.start_date}&end_date=${props.end_date}`
      : `/merchant/order/reports/data?limit=${props.limit}&offset=${props.offset}&start_date=${props.start_date}&end_date=${props.end_date}`;

    if (props.store_id) {
      url = url + '&store_id=' + props.store_id
    }
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}${url}`,
        config
      );
      if (response && response.data) {
        return {
          data: response.data,
          status: "success",
          error: null,
        } as unknown as OrderReportState;
      } else {
        return {
          data: response.data?.message,
          status: "empty",
          error: null,
        } as unknown as OrderReportState;
      }
    } catch (err) {
      if (err)
        return {
          data: "Something went wrong!",
          status: "error",
          error: err,
        } as unknown as OrderReportState;
    }
  }
);
