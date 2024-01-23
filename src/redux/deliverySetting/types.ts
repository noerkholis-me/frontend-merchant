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
}
