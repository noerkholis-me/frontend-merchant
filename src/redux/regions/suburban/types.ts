import { ReduxStatus } from "../../types";

export interface SubUrbanState {
  status: ReduxStatus;
  error: any;
  data: SubUrbanResponseProps;
}

export interface SubUrbanResponseProps {
  meta: SubUrbanRes;
  data: SubUrbanProp;
  message: string;
}

export interface SubUrbanRes {
  offset: number;
  limit: number;
  filter: string;
}

export interface SubUrbanData {
  id: number,
  suburbName: string
}

export interface SubUrbanProp {
  city_id: number,
  suburbs: SubUrbanData[]
}