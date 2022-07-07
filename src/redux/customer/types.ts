import { ReduxStatus, MetaProps } from "../types";


export interface CustomerState {
  status: ReduxStatus;
  error: any;
  data: CustomerResponse;
}

export interface CustomerResponse {
  meta: MetaProps;
  message: string;
  data: CustomerProps[]
}

export interface CustomerProps {
  id: number,
  name?: string,
  email?: string,
  phone?: string,
  register_date: string,
  last_purchase: string,
  status: boolean
}

export interface CustomerTotalState {
  status: ReduxStatus;
  error: any;
  data: CustomerTotalResponse;
}

export interface CustomerTotalResponse {
  meta: {
    total: number,
    offset: number,
    limit: number
  },
  message: string,
  data: {
    total_customer: number
  }
}