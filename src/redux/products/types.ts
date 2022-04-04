import { ReduxStatus } from "../types";

export interface ProductsState {
  status: ReduxStatus;
  error: any;
  data: ProductResponseProps;
}

export interface StoreDetailState {
  status: ReduxStatus;
  error: any;
  data: StoreDetailResponseProps;
}

export interface ProductResponseProps {
  meta: StoreListProps;
  data: ListStoreData[];
  message: string;
}

export interface StoreDetailResponseProps {
  meta: StoreListProps;
  data: ListStoreData;
  message: string;
}

export interface StoreListProps {
  offset: number;
  limit: number;
  filter: string;
  total?: number;
}

export interface ListStoreData {
  id: number,
  store_name: string,
  store_phone: string,
  address: string,
  province: ProvinceProps,
  city: CityProps,
  suburb: SubUrbanProps,
  area: AreaProps,
  google_maps_url: string,
  latitude: number,
  longitude: number,
  store_qr_code: string
}

export interface CreateProductTypes {
  product_name: string,
  category_id: number,
  sub_category_id: number,
  brand_id: number,
  product_detail: {
    product_type: string,
    is_customizable: boolean,
    product_price: number,
    discount_type: string,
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
  }
}

interface CityProps {
  id: number,
  city_name: string
}

interface ProvinceProps {
  id: number,
  province_name: string
}

interface SubUrbanProps {
  id: number,
  suburbName: string
}

interface AreaProps {
  id: number,
  area_name: string,
  postal_code: number
}