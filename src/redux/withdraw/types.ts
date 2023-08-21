import { ReduxStatus } from "../types";

export interface WithdrawState {
  status: ReduxStatus;
  error: any;
  data: WithdrawResponse;
}

export interface WithdrawResponse {
  meta: MetaProps;
  data: WithdrawData[];
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface WithdrawData {
  amount: string;
  amount_received: string;
  date: string;
  request_by: string;
  request_number: string;
  status: string;
  store_id: number;
  store_name: string;
}

export interface WithdrawTotalState {
  status: ReduxStatus;
  error: any;
  data: WithdrawTotalResponse;
}

export interface WithdrawTotalResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  message: string;
  data: {
    total_withdraw: number;
  };
}
