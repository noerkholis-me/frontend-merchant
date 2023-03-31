import { ReduxStatus } from "../types";

export interface StoreListState {
  status: ReduxStatus;
  error: any;
  data: StoreResponseProps;
}

export interface StoreDetailState {
  status: ReduxStatus;
  error: any;
  data: StoreDetailResponseProps;
}

export interface StoreResponseProps {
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
  id: number;
  store_name: string;
  store_phone: string;
  store_code: string;
  address: string;
  product_stores: ProductStoresProps[];
  province: ProvinceProps;
  city: CityProps;
  suburb: SubUrbanProps;
  area: AreaProps;
  google_maps_url: string;
  latitude: number;
  longitude: number;
  store_qr_code: string;
  store_logo: string;
  store_queue_url: string;
}

export interface ListStoreDataShort {
  id?: number;
  store_id?: number;
  store_name: string;
  is_active?: boolean;
}

export interface CreateStoreType {
  store_name: string;
  store_phone: string;
  address: string;
  province_id: number;
  city_id: number;
  suburb_id: number;
  area_id: number;
  google_maps_url: string;
  id?: number;
  store_logo: string;
}

interface CityProps {
  id: number;
  city_name: string;
}

interface ProvinceProps {
  id: number;
  province_name: string;
}

interface SubUrbanProps {
  id: number;
  suburbName: string;
}

interface AreaProps {
  id: number;
  area_name: string;
  postal_code: number;
}

export interface ProductStoresProps {
  product_id: number;
  product_name: string;
  product_store_qr_code: string;
}

export interface ProductStoresPropsViewPage {
  product_name: string;
  product_store_qr_code: string;
}

export interface NewStoreState {
  status: ReduxStatus;
  error: any;
  data: CreateStoreResponseProps;
}

export interface CreateStoreResponseProps {
  meta: StoreListProps;
  data: any;
  message: string;
}
