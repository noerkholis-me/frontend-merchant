import { ReduxStatus } from '../types';

export interface OrderState {
  status: ReduxStatus;
  error: any;
  data: OrderResponseProps;
}

export interface OrderDetailState {
  status: ReduxStatus;
  error: any;
  data: OrderDetailResponse;
}

export interface OrderResponseProps {
  meta: metaOrderProps;
  data: OrderProps[];
  message: string;
}

export interface OrderDetailResponse {
  meta: metaOrderProps;
  data: OrderDetailProps;
  message: string;
}

export interface metaOrderProps {
  offset: number;
  limit: number;
  total: number;
}

export interface OrderDetailProps {
  image_store_url?: string;
  store_name: string;
  store_address: string;
  store_phone_number: string;
  invoice_number: string;
  order_number: string;
  order_type: string;
  order_date: string;
  order_time: string;
  order_detail: [
    {
      product_name: string;
      qty: number;
      total: string;
      no_sku: string;
      product_price: string|any;
      order_detail_add_on?: [{ no_sku?: string; product_name: string, product_price: string|any }];
    }
  ];
  sub_total: string;
  tax: string;
  tax_percentage: number;
  service_percentage: number;
  service_fee: string;
  payment_fee_type: string;
  payment_fee_owner: string;
  payment_fee_customer: string;
  loyalty_usage: string;
  total: string;
  order_queue: 1;
  payment_status: string;
  reference_number: string;
  customer_name: string;
  cashier_name: string;
  order_qr_code: string;
  shipper_order_id?: string;
  customer_billing_address?: string;
  customer_phone?: string;
  customer_shipping_address?: string;
  destination_address?: string;
  payment_method: string;
  delivery_fee: string;
  discount_amount: string;
  device_type: string;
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
