import { ReduxStatus } from "../types";

export interface BankState {
  status: ReduxStatus;
  error: any;
  data: BankResponse;
}

export interface BankResponse {
  meta: BankMeta;
  data: BankTypes[];
  message: string;
}

export interface BankDetailState {
  status: ReduxStatus;
  error: any;
  data: BankDetailProps;
}

export interface BankDetailProps {
  meta: BankMeta;
  data: BankTypes;
  message: string;
}

export interface BankMeta {
  offset: number;
  limit: number;
  total: number;
  filter?: string;
}

export interface BankTypes {
  bank_name: string,
  account_number: string,
  account_name: string,
  is_primary: boolean
  id?: string;
}