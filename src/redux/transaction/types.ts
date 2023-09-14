import { ReduxStatus } from '../types';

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
  reference_number: string;
  date: Date;
  transaction_type: string;
  status: string;
  amount: string;
}

// Active Balance
export interface ActiveBalanceState {
  status: ReduxStatus;
  error: any;
  data: ActiveBalanceResponse;
}

export interface ActiveBalanceResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  message: string;
  data: {
    active_balance: string;
    filtered_active_balance: string;
    total_active_balance: string;
  };
}

// Total Transaction Dashboard
export interface TransactionTotalState {
  status: ReduxStatus;
  error: any;
  data: TransactionTotalResponse;
}

export interface TransactionTotalResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  message: string;
  data: {
    total_transaction: number;
  };
}

// Total Transaction Amount Dashboard
export interface TransactionAmountState {
  status: ReduxStatus;
  error: any;
  data: TransactionAmountResponse;
}

export interface TransactionAmountResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  message: string;
  data: {
    total_transaction_amount: number;
  };
}

// Total Transaction Amount Dashboard
export interface TransactionChartState {
  status: ReduxStatus;
  error: any;
  data: TransactionChartResponse;
}

export interface TransactionChartResponse {
  meta: {
    total: number;
    offset: number;
    limit: number;
  };
  message: string;
  data: TransactionChartProps[];
}

export interface TransactionChartProps {
  date: string;
  total_transaction: number;
  total_member: number;
}

export interface GetActiveBalanceProps {
  store_id?: string;
  start_date?: string;
  end_date?: string;
  status?: string;
  status_order?: string;
}
