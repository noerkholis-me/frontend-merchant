import { ReduxStatus } from "../../types";

export interface CityState {
  status: ReduxStatus;
  error: any;
  data: CityResponseProps;
}

export interface CityResponseProps {
  meta: CityRes;
  data: CityProp;
  message: string;
}

export interface CityRes {
  offset: number;
  limit: number;
  filter: string;
}

export interface CityData {
  id: number,
  city_name: string
}

export interface CityProp {
  province_id: number,
  cities: CityData[]
}