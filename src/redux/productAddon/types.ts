import { ReduxStatus } from "../types";

export interface ProductAddOnsState {
  status: ReduxStatus;
  error: any;
  data: ProductAddOnResponse;
}

export interface ProductAddOnResponse {
  meta: MetaType;
  data: productAddOn[];
  message: string;
}

export interface ProductAddOnsDetailState {
  status: ReduxStatus;
  error: any;
  data: ProductAddOnsDetailReponse;
}

export interface ProductAddOnsDetailReponse {
  meta: MetaType;
  data: productAddOn;
  message: string;
}

export interface MetaType {
  offset: number;
  limit: number;
  total?: number;
}

export interface CreateproductAddOns {
  product_assign_id: number,
  product_id: number,
  is_active: boolean,
  id?: number;
  product_type: string
}

export interface productAddOn {
  id: number,
  product_id: number,
  product_name: string,
  merchant_id: number,
  productAddOn?: [
    {
      product_assign_id: number,
      product_name: string,
      product_type: string
    }]
}

export interface ProductAddOnDataDetailState {
  status: ReduxStatus;
  data: ProductAddOnDataDetailReponse;
  error: any;
}

export interface ProductAddOnDataDetailReponse {
  meta: MetaType;
  data: ProductAssignListTypes[];
  message: string;
}

export interface ProductAssignListTypes {
  id: number,
  is_active: boolean,
  product_assign_id: number,
  product_name: string,
  product_type: string

}