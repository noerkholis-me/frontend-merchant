import { ReduxStatus } from "../types";

export interface TableListState {
  status: ReduxStatus;
  error: any;
  data: TableListResponse;
}

export interface TableListResponse {
  meta: TableMeta;
  data: TableProps[];
  message: string;
}

export interface TableDetailState {
  status: ReduxStatus;
  error: any;
  data: TableDetailResponse;
}

export interface TableDetailResponse {
  meta: TableMeta;
  data: TableProps;
  message: string;
}

export interface TableMeta {
  offset: number;
  limit: number;
  filter: string;
  total?: number;
}

export interface TableProps {
  id: number,
  name: string,
  status: boolean,
  is_available?: boolean,
  store: {
    id: number,
    name: string
  },
  table_type: {
    id: number,
    name: string
  }
}

export interface CreateTableProps {
  name: string,
  store_id: number,
  table_type_id: number,
  status: boolean
  id?: number
}