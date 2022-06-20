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
  product_id: number,
  product_name: string,
  category: {
    id: number,
    category_name: string
  },
  sub_category: {
    id: number,
    sub_category_name: string
  },
  brand: any,
  status: boolean,
  merchant_id: number,
  product_detail: {
    product_type: string,
    is_customizable: boolean,
    product_price: number,
    discount_type: number,
    discount: number,
    product_price_after_discount: number,
    product_image_main: string,
    product_image_1: string,
    product_image_2: string,
    product_image_3: string,
    product_image_4: string
  },
  product_description: {
    short_description: string,
    long_description: string
  },
}