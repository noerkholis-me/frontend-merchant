import { ReduxStatus } from "../types";

export interface ProductHistorysState {
  status: ReduxStatus;
  error: any;
  data: ProductHistoryResponseProps;
}

export interface ProductHistoryResponseProps {
  meta: MetaType;
  data: ProductHistoryStoreType[];
  message: string;
}

export interface ProductHistoryDetailState {
  status: ReduxStatus;
  error: any;
  data: ProductHistoryDetailResponse;
}

export interface ProductHistoryDetailResponse {
  meta: MetaType;
  data: ProductHistoryStoreType;
  message: string;
}

export interface MetaType {
  offset: number;
  limit: number;
  total?: number;
}

export interface ProductHistoryStoreType {
  data?: ProductHistoryStoresListTypes[] 
}


export interface ProductHistoryStoresListTypes {
  id: number;
  product_name: string;
  store_name: string;
  product_store_id: number;
  stock: number;
  stock_changes: string;
  notes: string;
  created_at: string;
}