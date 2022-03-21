import { ReduxStatus } from "../types";

export interface AddUserState {
  status: ReduxStatus;
  error: any;
  data: addUserResponseProps;
}

export interface addUserResponseProps {
  meta: metaUserProps;
  data: addUserData;
  message: string;
}
export interface metaUserProps{
  offset: number;
  limit: number;
  total: number;
}
export interface addUserProps {
  first_name: string;
  last_name: string;
  email: string;
  role_id: any;
  access_token: string;
}

export interface addUserData {
  id: number;
  createdAt: string;
  isDeleted: boolean;
  email: string;
  phone: string;
  gender: string;
  birthDateFormat: string;
  updated_at: string;
  first_name: string;
  last_name: string;
  full_name: string;
  birth_date: any;
  is_active: boolean;
  merchant: merchantData;
}

export interface merchantData {
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  gender: string;
  name: string;
  logo: string;
  display: boolean;
  status: string;
  province: string;
  address: string;
  phone: string;
  story: any;
  url: string;
  anchor: boolean;
  rating: number;
  district: any;
  township: any;
  region: any;
  village: any;
  courierPointLocation: any;
  resetTime: any;
  codeExpire: any;
  balance: number;
  role: roleData;
  hokeba: boolean;
  thumbnailImageLink: string;
  id: number;
  email: string;
  birth_date: string;
  full_name: string;
  domain: any;
  account_number: string;
  account_alias: string;
  merchant_code: string;
  type: string;
  company_name: any;
  city_name: any;
  postal_code: string;
  commission_type: any;
  meta_description: any;
  merchant_url_page: any;
  url_banner: any;
  quick_response: any;
  product_availability: any;
  product_quality: any;
  count_rating: number;
  product_handled_and_shipped_description: any;
  product_handled_description: any;
  product_shipped_description: any;
  is_active: boolean;
  couriers: any;
  unpaid_customer: number;
  unpaid_hokeba: number;
  paid_hokeba: number;
  order_stat: any;
  lists: any;
  payment_method: any;
  rating_stat: any;
  code: string;
  seller_reviews: any;
}

export interface roleData {
  id: number;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  name: string;
  key: string;
  description: string;
  featureList: any;
  feature_list: any;
  is_active: any;
}
