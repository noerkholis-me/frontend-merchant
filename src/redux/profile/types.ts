import { ReduxStatus } from "../types";

export interface ProfileState {
  status: ReduxStatus;
  error: any;
  data: PasswordResponseProps;
}

export interface PasswordResponseProps {
  meta: MetaType;
  data: PasswordStoreType;
  message: string;
}

export interface MetaType {
  offset: number;
  limit: number;
  total?: number;
}

export interface PasswordStoreType {
  gender: string;
  name: string;
  logo: string;
  display: boolean;
  type: string;
  status: string;
  address: string;
  phone: string;
  story: string;
  url: string;
  anchor: boolean;
  rating: string;
  balance: number;
  resetTime: string;
  active: boolean;
  email: string;
  birth_date: string;
  full_name: string;
  domain: string;
  account_number: string;
  account_alias: string;
  merchant_code: string;
  company_name: string;
  province: {
    id: number,
    isDeleted: boolean,
    shipperProvincename: string
  };
  city: {
    id: number,
    isDeleted: boolean,
    shipperCityname: string
  };
  suburb: {
    id: number,
    isDeleted: boolean,
    name: string,
    alias: string
  };
  area: {
    id: number,
    isDeleted: boolean,
    name: string,
    alias: string,
    postCode: string
  };
  postal_code: string;
  commission_type: string;
  meta_description: string;
  merchant_url_page: string;
  url_banner: string;
  quick_response: string;
  product_availability: string;
  product_quality: string;
  product_store_required: boolean;
  count_rating: number;
  is_active: boolean;
  store_access?: StoreAccessProps;
  first_name?: string;
  last_name?: string;
  global_store_qr_group: boolean;
}

export interface StoreAccessProps {
  id: number;
  user_merchant_id: number;
  user_name: string;
  merchant_id: number;
  is_active: boolean;
  data_store: UserDataStore[];
}

export interface UserDataStore {
  store_id: number;
  store_name: string;
  is_active: boolean;
}