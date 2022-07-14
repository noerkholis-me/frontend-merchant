import { ReduxStatus } from '../types';

export interface SesiKasirState {
  status: ReduxStatus;
  error: any;
  data: SesiKasirResponseProps;
}

export interface SesiKasirResponseProps {
  meta: MetaProps;
  data: SesiKasirData[];
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface SesiKasirData {
  cashier_name: string;
  store_name: string;
  start_time: any;
  end_time: any;
  session_code: string;
}
