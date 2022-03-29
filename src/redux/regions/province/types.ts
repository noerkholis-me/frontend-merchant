import { ReduxStatus } from "../../types";

export interface ProvinceState {
  status: ReduxStatus;
  error: any;
  data: ProvinceResponseProps;
}

export interface ProvinceResponseProps {
  meta: ProvinceListProps;
  data: ProvincesData[];
  message: string;
}

export interface ProvinceListProps {
  offset: number;
  limit: number;
  filter: string;
}

export interface ProvincesData {
  id: number,
  province_name: string
}