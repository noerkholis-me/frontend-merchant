import { ReduxStatus } from "../types";

export interface SequenceState {
  status: ReduxStatus;
  error: any;
  data: sequenceResponseProps;
}

export interface sequenceResponseProps {
  meta: metaSequenceProps;
  data: sequenceProps[];
  message: string;
}

export interface metaSequenceProps{
  offset: number;
  limit: number;
  total: number;
}

export interface sequenceProps {
  id: number;
  subscategory_name: string;
  image_web: string;
  image_mobile: string;
  is_deleted: boolean;
  is_active: boolean;
  sequence: number;
  category_id: number;
  merchant_id: number;
  subcategory_id: number;
  category_id: number;
}

export interface updateSequenceProps{
  access_token: string;
  data: dataUpdate[];
}

export interface dataUpdate{
  id : number;
  sequence: number;
}