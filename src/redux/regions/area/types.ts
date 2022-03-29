import { ReduxStatus } from "../../types";

export interface AreaState {
  status: ReduxStatus;
  error: any;
  data: AreaResponseProps;
}

export interface AreaResponseProps {
  meta: AreaRes;
  data: AreaProp;
  message: string;
}

export interface AreaRes {
  offset: number;
  limit: number;
  filter: string;
}

export interface AreaData {
  id: number,
  area_name: string,
  postal_code: string
}

export interface AreaProp {
  suburb_id: number,
  areas: AreaData[]
}