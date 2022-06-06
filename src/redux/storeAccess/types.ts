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
    user_merchant_id: number;
    store_id: detailDataAccess[];
  };
  id_assign: any;
}

export interface detailDataAccess {
  id: number;
}

export interface DeleteAssignProps {
  id_assign: any;
}
