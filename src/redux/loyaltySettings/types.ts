import { ReduxStatus } from '../types';

export interface LoyaltyState {
  status: ReduxStatus;
  error: any;
  data: LoyaltyResponseProps;
}

export interface LoyaltyResponseProps {
  meta: MetaProps;
  data: LoyaltyData[];
  message: string;
}

export interface ShowBrandState {
  status: ReduxStatus;
  error: any;
  data: ShowBrandResponseProps;
}

export interface ShowBrandResponseProps {
  meta: MetaProps;
  data: LoyaltyData;
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface LoyaltyData {
  id: number;
  usage_type: string;
  loyalty_usage_value: string;
  max_loyalty_usage_value: string;
  cashback_type: string;
  cashback_value: string;
  max_cashback_value: string;
  is_deleted: boolean;
  subs_category_id: number;
  subs_category_name: string;
  merchant_id: number;
}

export interface CreateLoyaltyTypes {
  data: {
    usage_type: any;
    loyalty_usage_value: any;
    max_loyalty_usage_value: any;
    cashback_type: any;
    cashback_value: any;
    max_cashback_value: any;
  };
  sub_category_id: any;
}

export interface EditLoyaltyTypes {
  data: {
    usage_type: any;
    loyalty_usage_value: any;
    max_loyalty_usage_value: any;
    cashback_type: any;
    cashback_value: any;
    max_cashback_value: any;
  };
  sub_category_id: any;
  id: any;
}

export interface DeleteLoyaltyProps {
  id: any;
}
