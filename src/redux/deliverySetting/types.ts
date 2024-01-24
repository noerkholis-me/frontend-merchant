import { ReduxStatus, MetaProps } from '../types';

export interface DeliverySettingState {
  status: ReduxStatus;
  error: any;
  data: DeliverySettingResponse;
}

export interface DeliverySettingResponse {
  meta: MetaProps;
  data: DeliverySettingProps;
  message: string;
}

export interface DeliverySettingProps {
  store_name: string;
  delivery_method: string;
  normal_price: string;
  normal_price_max_range: number;
  basic_price: string;
  basic_price_max_range: number;
  is_active_base_price: boolean;
  is_shipper: boolean;
  store_id: number;
}

export interface DeliverySettingPayload {
  delivery_method: string;
  normal_price: number;
  normal_price_max_range: number;
  basic_price: number;
  basic_price_max_range: number;
  is_active_base_price: boolean;
  is_shipper: boolean;
  store_id: number;
}

export interface DeliverySettingListPayload {
  limit: number;
  offset: number;
}

export interface UpdateDeliverySettingPayload {
  id: number;
  body: DeliverySettingPayload;
}
