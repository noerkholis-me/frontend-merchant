import { ReduxStatus } from "../types";
import { ListStoreDataShort } from "../storelist";

export interface CreateVoucherState {
  status: ReduxStatus;
  error: any;
  data: CreateVoucherResponseProps;
}

export interface ListVoucherState {
  status: ReduxStatus;
  error: any;
  data: ListVoucherResponseProps;
}

export interface DetailVoucherState {
  status: ReduxStatus;
  error: any;
  data: DetailVoucherResponseProps;
}

export interface DeleteVoucherState {
  status: ReduxStatus;
  error: any;
  data: DeleteVoucherResponseProps;
}

export interface UpdateVoucherState {
  status: ReduxStatus;
  error: any;
  data: UpdateVoucherResponseProps;
}

export interface AssignVoucherToStoreState {
  status: ReduxStatus;
  error: any;
  data: UpdateVoucherResponseProps;
}

export interface DetailAssignVoucherToStoreState {
  status: ReduxStatus;
  error: any;
  data: DetailAssignVoucherToStoreProps;
}

export interface CreateVoucherResponseProps {
  meta: MetaProps;
  data: VoucherData;
  message: string;
}

export interface ListVoucherResponseProps {
  meta: MetaProps;
  data: VoucherData[];
  message: string;
}

export interface DetailVoucherResponseProps {
  meta: MetaProps;
  data: VoucherData;
  message: string;
}

export interface DeleteVoucherResponseProps {
  meta: MetaProps;
  data: string;
  message: string;
}

export interface UpdateVoucherResponseProps {
  meta: MetaProps;
  data: string;
  message: string;
}

export interface AssignVoucherToStoreProps {
  meta: MetaProps;
  data: any;
  message: string;
}

export interface DetailAssignVoucherToStoreProps {
  meta: MetaProps;
  data: DetailAssignStoreProps;
  message: string;
}

export interface MetaProps {
  total: number;
  offset: number;
  limit: number;
}

export interface VoucherData {
  id: number;
  value: number | string;
  purchasePrice: number | string;
  expiryDay: number | string;
  name: string;
  code: string;
  description: string;
  valueText: string;
  merchant: {
    id: number;
    full_name: string;
    email: string;
    user_type: string;
  };
  voucherType: string;
  available: boolean;
  howToUse: { id: number; content: string };
}

export interface CreateVoucherProps {
  value: string;
  purchasePrice: string;
  expiryDay: string;
  name: string;
  code: string;
  description: string;
  voucherType: string;
  valueText: string;
  howToUse: string;
}

export interface UpdateVoucherProps {
  id: string | number;
  value: string;
  purchasePrice: string;
  expiryDay: string;
  name: string;
  code: string;
  description: string;
  voucherType: string;
  valueText: string;
  howToUse: string;
}

export interface ListVoucherProps {
  offset?: number;
  limit?: number;
  filter?: string;
}

export interface AssignStoreProps {
  voucher_id: number;
  store_id: Array<number>;
  is_edit: any;
}

export interface DetailAssignStoreProps {
  voucher_id: number;
  store_id: ListStoreDataShort[];
}
