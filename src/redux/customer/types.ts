import { ReduxStatus } from "../types";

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