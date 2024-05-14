import { ReduxStatus } from "../types";

export interface ProductsState {
  status: ReduxStatus;
  error: any;
  data: ProductResponseProps;
}

export interface ProductResponseProps {
  meta: MetaType;
  data: ProductStoreType[];
  message: string;
}

export interface ProductDetailState {
  status: ReduxStatus;
  error: any;
  data: ProductDetailResponse;
}

export interface ProductDetailResponse {
  meta: MetaType;
  data: ProductStoreType;
  message: string;
}

export interface MetaType {
  offset: number;
  limit: number;
  total?: number;
}

export interface CreateProductStoreTypes {
  id?: string,
  store_id: number,
  product_id: number,
  is_active: boolean,
  store_price: number,
  discount_type: string,
  discount: number,
  final_price: number,
  stock: number,
  is_publish: boolean,
  is_stock: boolean
}

export interface ProductStoreType {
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

  productStore?: ProductStoresListTypes[]
}

export interface ProductStoresListTypes {
  id: number,
  product_id: number,
  store_id: number,
  store_name: string,
  store_price: string,
  discount_type: string,
  discount: number,
  final_price: string,
  is_active: boolean,
  is_deleted: boolean
}