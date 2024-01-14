import { ReduxStatus } from '../types';

export interface DeliveryState {
  status: ReduxStatus;
  error: any;
  data: DeliveryResponseProps;
}

export interface DeliveryResponseProps {
  meta: MetaProps;
  data: DeliveryData[];
  message: string;
}

export interface ShowBrandState {
  status: ReduxStatus;
  error: any;
  data: ShowBrandResponseProps;
}

export interface ShowBrandResponseProps {
  meta: MetaProps;
  data: DeliveryData;
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface DeliveryData {
  id: number;
  isDeleted: boolean;
  maxRangeDelivery: number;
  kmPriceValue: number;
  enableFlatPrice: boolean;
  maxRangeFlatPrice: number;
  flatPriceValue: number;
  deliverFee: 'number';
  calculatedMethod: string;
  store: object;
}

export interface CreateDeliveryTypes {
  store_id: number;
  max_range_delivery: number;
  km_price_value: number;
  enable_flat_price: boolean;
  flat_price_value: number;
  max_range_flat_price: number;
  deliver_fee: number,
  calculate_method: string;
}

export interface EditDeliveryTypes {
  store_id: number;
  max_range_delivery: number;
  km_price_value: number;
  enable_flat_price: boolean;
  flat_price_value: number;
  max_range_flat_price: number;
  deliver_fee: number,
  calculate_method: string;
}

export interface DeleteDeliveryProps {
  id: any;
}
