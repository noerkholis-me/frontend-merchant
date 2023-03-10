import { ReduxStatus } from "../types";

export interface ProductsState {
  status: ReduxStatus;
  error: any;
  data: ProductResponseProps;
}

export interface ProductResponseProps {
  meta: MetaType;
  data: ProductType[];
  message: string;
}

export interface ProductDetailState {
  status: ReduxStatus;
  error: any;
  data: ProductResponse;
}

export interface ProductAdditionalState {
  status: ReduxStatus;
  error: any;
  data: ProductAdditionalResponse;
}

export interface ProductAdditionalResponse {
  meta: MetaType;
  data: ProductAdditional[];
  message: string;
}

export interface ProductAdditional {
  id: number;
  product_name: string;
  merchant_id: number;
}
export interface ProductTypeState {
  status: ReduxStatus;
  error: any;
  data: ProductTypeResponse;
}

export interface ProductTypeResponse {
  meta: MetaType;
  data: ProductTypeProps[];
  message: string;
}

export interface ProductTypeProps {
  id: number;
  product_type: string;
  is_active: boolean;
  merchant_id: number;
}

export interface ProductResponse {
  meta: MetaType;
  data: ProductType;
  message: string;
}

export interface MetaType {
  offset: number;
  limit: number;
  total?: number;
}

export interface ProductType {
  product_id: string;
  product_name: string;
  no_sku: string;
  category: {
    id: number;
    category_name: string;
  };
  sub_category: {
    id: number;
    sub_category_name: string;
  };
  subs_category: {
    id: number;
    subs_category_name: string;
  };
  brand: {
    id: number;
    brand_name: string;
  };
  product_detail: {
    product_type: string;
    is_customizable: boolean;
    product_price: number;
    discount_type: string;
    discount: number;
    product_price_after_discount: number;
    product_image_main: string;
    product_image_1: string;
    product_image_2: string;
    product_image_3: string;
    product_image_4: string;
  };
  product_description: {
    short_description: string;
    long_description: string;
  };
  productStore: [];
}

export interface CreateProductTypes {
  id?: string;
  product_name: string;
  no_sku: string;
  category_id: number;
  sub_category_id: number;
  subs_category_id: number;
  brand_id: number;
  product_detail: {
    product_type: string;
    is_customizable: boolean;
    product_price: number | string;
    discount_type: string;
    discount: number | string;
    product_price_after_discount: number | string;
    product_image_main: string;
    product_image_1: string;
    product_image_2: string;
    product_image_3: string;
    product_image_4: string;
  };
  product_description: {
    short_description: string;
    long_description: string;
  };
  product_store?: ProductStoreTypes[];
}

export interface ProductStoreTypes {
  id?: number;
  store_id: string;
  product_id: string;
  store_price: number;
  discount_type: string;
  discount: number;
  final_price: number;
  is_deleted?: boolean;
  is_active?: boolean;
  store_name?: string;
}

export interface AssignProductStoreTypes {
  discount: string; //num
  discount_type: string;
  final_price: number; //str
  id: number;
  is_deleted: boolean;
  is_active?: boolean;
  product_id: string; //num
  store_id: string; //num
  store_name: string;
  store_price: string;
}

// Dashboard
export interface ProductDashboardState {
  status: ReduxStatus;
  error: any;
  data: ProductDashboardResponse;
}

export interface ProductDashboardResponse {
  meta: MetaType;
  data: {
    total_product: number;
  };
  message: string;
}
