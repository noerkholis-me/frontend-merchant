import { ReduxStatus } from "../types";

export interface StoreAccessState {
  status: ReduxStatus;
  error: any;
  data: StoreAccessResponseProps;
}

export interface StoreAccessResponseProps {
  meta: metaStoreAccessProps;
  data: StoreAccessProps[];
  message: string;
}

export interface metaStoreAccessProps {
  offset: number;
  limit: number;
  total: number;
}

export interface StoreAccessProps {
  id: number;
  user_merchant_id: number;
  user_name: string;
  merchant_id: number;
  is_active: boolean;
  data_store: StoreAccessDetailProps[];
}

export interface StoreAccessDetailProps {
  store_id: number;
  store_name: string;
  is_active: boolean;
}

export interface updateStoreAccessProps {
  data: {
    user_merchant_id: any;
    store_id: detailDataAccess[];
  };
  id_assign: any;
}

export interface detailDataAccess {
  id: any;
}

export interface DeleteAssignProps {
  id_assign: any;
}

export interface StoreAccessStateV2 {
  status: ReduxStatus;
  error: any;
  data: StoreAccessResponsePropsV2;
}

export interface StoreAccessResponsePropsV2 {
  meta: metaStoreAccessProps;
  data: StoreAccessPropsV2;
  message: string;
}

export interface StoreAccessPropsV2 {
  id: number;
  user_merchant_id: number;
  user_name: string;
  merchant_id: number;
  is_active: boolean;
  data_store: StoreAccessDetailProps[];
}

export interface StoreAccessPropsV3 {
  id: number;
  user_merchant_id: number;
  user_name: string;
  merchant_id: number;
  is_active: boolean;
  data_store: StoreAccessDetailProps[];
}
