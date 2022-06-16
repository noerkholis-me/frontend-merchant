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
  request_number: string,
  date: string,
  status: string,
  amount: string
}