import { ReduxStatus } from "../types";

export interface TableTypesState {
  status: ReduxStatus;
  error: any;
  data: TableTypesResponse;
}

export interface TableTypesResponse {
  meta: TableTypeMetaProps;
  data: TableTypeData[];
  message: string;
}

export interface TableTypeDetailState {
  status: ReduxStatus;
  error: any;
  data: TableTypesDetailResponse;
}

export interface TableTypesDetailResponse {
  meta: TableTypeMetaProps;
  data: TableTypeData;
  message: string;
}

export interface TableTypeMetaProps {
  offset: number;
  limit: number;
  filter: string;
  total?: number;
}

export interface TableTypeData {
  id: number,
  name: string,
  total_person: string
}

export interface CreateTableTypeProps {
  name: string,
  minimum_table_count: number,
  maximum_table_count: number,
  id?: number
}