import { ReduxStatus } from "../types";

export interface TransactionState {
  status: ReduxStatus;
  error: any;
  data: TransactionResponse;
}

export interface TransactionResponse {
  meta: MetaProps;
  data: TransactionDataProps;
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface TransactionDataProps {
  active_balance: string,
  transaction_responses: TransactionData[]
}

export interface TransactionData {
  reference_number: string,
  date: Date,
  transaction_type: string,
  status: string,
  amount: string
}