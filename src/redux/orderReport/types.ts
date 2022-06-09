import { ReduxStatus } from "../types";

export interface OrderReportState {
  status: ReduxStatus;
  error: any;
  data: OrderResponseProps;
}

export interface OrderResponseProps {
  meta: metaOrderProps;
  data: OrderProps[];
  message: string;
}

export interface metaOrderProps {
  offset: number;
  limit: number;
  total: number;
}

export interface OrderProps {
  invoice_number: string;
  order_number: string;
  merchant_name: string;
  customer_name: string;
  total_amount: string;
  order_type: string;
  status_order: string;
  order_queue: number;
  order_detail: orderDetailProps[];
  status: string;
  payment_type: string;
  payment_channel: string;
  total_amount_payment: string;
  payment_date: string;
}

export interface orderDetailProps {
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

export interface updateOrderProps {
  data: { order_number: string; status_order: string };
}
