import { ReduxStatus } from "../types";

export interface ClosingReportState {
  status: ReduxStatus;
  error: any;
  data: ClosingResponseProps;
}

export interface ClosingResponseProps {
  meta: metaClosingProps;
  data: ClosingProps[];
  message: string;
}

export interface metaClosingProps {
  offset: number;
  limit: number;
  total: number;
}

export interface ClosingProps {
  invoice_number: string;
  Closing_number: string;
  merchant_name: string;
  customer_name: string;
  total_amount: string;
  Closing_type: string;
  status_Closing: string;
  Closing_queue: number;
  Closing_detail: ClosingDetailProps[];
  status: string;
  payment_type: string;
  payment_channel: string;
  total_amount_payment: string;
  payment_date: string;
}

export interface ClosingDetailProps {
  product_id: number;
  product_name: string;
  product_price: string;
  product_qty: number;
  notes: string;
  productAddOn: productAddOnProps[];
}

export interface productAddOnProps {
  product_id: number;
  product_name: string;
  product_price: string;
  product_qty: number;
  notes: string;
}

export interface updateClosingProps {
  data: { Closing_number: string; status_Closing: string };
}
