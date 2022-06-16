import { ReduxStatus } from "../types";

export interface TransactionState {
  status: ReduxStatus;
  error: any;
  data: TransactionResponse;
}

export interface TransactionResponse {
  meta: MetaProps;
  data: TransactionData[];
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface TransactionData {
  reference_number: string,
  date: Date,
  transaction_type: string,
  status: string,
  amount: string
}

// Active Balance
export interface ActiveBalanceState {
  status: ReduxStatus;
  error: any;
  data: ActiveBalanceResponse
}

export interface ActiveBalanceResponse {
  meta: {
    total: number,
    offset: number,
    limit: number
  },
  message: string,
  data: {
    active_balance: string,
    total_active_balance: string
  }
}