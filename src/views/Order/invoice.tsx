import { format } from 'path';
import './invoice.css';
import { formatCurrency } from 'src/helper/generalFunction';

const data = {
  image_store_url:
    'https://sandbox-api.sandbox.co.id/images/setting/030423-111124_setting_image-1.jpg',
  store_name: 'Home Center Store Berkah',
  store_address:
    'Kawasan Niaga Terpadu Sudirman (SCBD, Jl. Tulodong Atas 2 No.Lot 12, RT.5/RW.3, Senayan, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12190',
  store_phone_number: '08111111111',
  invoice_number: 'INV231200006',
  order_number: 'SBX231234000006',
  order_type: 'DINE IN',
  order_date: '06-12-2023',
  order_time: '14:41:15',
  order_detail: [
    {
      product_name: 'Onigiring Niji',
      qty: 1,
      total: '8009',
      no_sku: '7',
      notes: '',
      order_detail_add_on: [],
    },
    {
      product_name: 'Roti bakar',
      qty: 1,
      total: '90001',
      no_sku: '004',
      notes: '',
      order_detail_add_on: [],
    },
    {
      product_name: 'Ramen',
      qty: 1,
      total: '809',
      no_sku: '898989',
      notes: '',
      order_detail_add_on: [
        {
          no_sku: '898989',
          product_name: 'Sambal',
        },
      ],
    },
  ],
  sub_total: '138819',
  tax: '1389',
  tax_percentage: 1,
  service_percentage: 1,
  service_fee: '1389',
  payment_fee_type: 'OWNER',
  payment_fee_owner: '4500',
  payment_fee_customer: '0',
  total: '141597',
  order_queue: 1,
  payment_status: 'PAID',
  reference_number: '-',
  customer_name: 'sTesla',
  customer_shipping_address: '-',
  customer_billing_address: '-',
  customer_phone: '081303127334',
  destination_address: '-',
  cashier_name: 'Admin',
  order_qr_code:
    'https://sandbox-api.stagingapps.net/external/U0JYMjMxMjM0MDAwMDA2/get-order-detail',
  shipper_order_id: null,
  table: null,
  pickup_point: null,
};

function Invoice() {
  const data = {
    image_store_url:
      'https://sandbox-api.sandbox.co.id/images/setting/030423-111124_setting_image-1.jpg',
    store_name: 'Home Center Store Berkah',
    store_address:
      'Kawasan Niaga Terpadu Sudirman (SCBD, Jl. Tulodong Atas 2 No.Lot 12, RT.5/RW.3, Senayan, Kec. Kby. Baru, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12190',
    store_phone_number: '08111111111',
    invoice_number: 'INV231200006',
    order_number: 'SBX231234000006',
    order_type: 'DINE IN',
    order_date: '06-12-2023',
    order_time: '14:41:15',
    order_detail: [
      {
        product_name: 'Onigiring Niji',
        qty: 1,
        total: '8009',
        no_sku: '7',
        notes: '',
        order_detail_add_on: [],
      },
      {
        product_name: 'Roti bakar',
        qty: 1,
        total: '90001',
        no_sku: '004',
        notes: '',
        order_detail_add_on: [],
      },
      {
        product_name: 'Ramen',
        qty: 1,
        total: '809',
        no_sku: '898989',
        notes: '',
        order_detail_add_on: [
          {
            no_sku: '898989',
            product_name: 'Sambal',
          },
        ],
      },
    ],
    sub_total: '138819',
    tax: '1389',
    tax_percentage: 1,
    service_percentage: 1,
    service_fee: '1389',
    payment_fee_type: 'OWNER',
    payment_fee_owner: '4500',
    payment_fee_customer: '0',
    total: '141597',
    order_queue: 1,
    payment_status: 'PAID',
    reference_number: '-',
    customer_name: 'sTesla',
    customer_shipping_address: '-',
    customer_billing_address: '-',
    customer_phone: '081303127334',
    destination_address: '-',
    cashier_name: 'Admin',
    order_qr_code:
      'https://sandbox-api.stagingapps.net/external/U0JYMjMxMjM0MDAwMDA2/get-order-detail',
    shipper_order_id: null,
    table: null,
    pickup_point: null,
  };

  return (
    <div className="invoice-container">
      <div className="">
        <h1>INVOICE</h1>
        <p>
          {data.invoice_number}/{data.order_number}
        </p>
      </div>
      <div className="invoice-header">
        <div className="invoice-header__seller-section">
          <h6 className="title">Diterbitkan Atas Nama</h6>
          <div className="info-container">
            <span className="subtitle">Penjual</span>
            <p className="info">{data.store_name}</p>
          </div>
        </div>
        <div className="invoice-header__buyer-section">
          <h6 className="title">Untuk</h6>
          <div className="info-container">
            <span className="subtitle">Pembeli</span>
            <p className="info bold">{data.customer_name}</p>
          </div>
          <div className="info-container">
            <span className="subtitle">Tanggal Pembelian</span>
            <p className="info bold">{data.order_date}</p>
          </div>
          <div className="info-container">
            <span className="subtitle">Alamat Pengiriman</span>
            <p className="info">{data.customer_shipping_address ?? '-'}</p>
          </div>
        </div>
      </div>
      <div className="invoice-table">
        <div className="invoice-table__header">
          <div
            style={{
              width: '52%',
              textAlign: 'left',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              color: '#31353B',
              fontSize: '0.8571428571428571rem',
            }}
          >
            Produk
          </div>
          <div
            style={{
              width: '8%',
              textAlign: 'right',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              color: '#31353B',
              fontSize: '0.8571428571428571rem',
            }}
          >
            Jumlah
          </div>
          <div
            style={{
              width: '20%',
              textAlign: 'right',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              color: '#31353B',
              fontSize: '0.8571428571428571rem',
            }}
          >
            Harga Satuan
          </div>
          <div
            style={{
              width: '20%',
              textAlign: 'right',
              textTransform: 'uppercase',
              fontWeight: 'bold',
              color: '#31353B',
              fontSize: '0.8571428571428571rem',
            }}
          >
            Total Harga
          </div>
        </div>
        <div className="invoice-table__body">
          {data.order_detail.map((product) => {
            return (
              <div className="order-item-container">
                <div
                  style={{
                    width: '52%',
                    textAlign: 'left',
                    textTransform: 'uppercase',
                    fontWeight: 'bold',
                    color: '#31353B',
                    fontSize: '0.8571428571428571rem',
                  }}
                >
                  <p>{product.product_name}</p>
                  {product.order_detail_add_on &&
                  product.order_detail_add_on.length > 0
                    ? product.order_detail_add_on.map((addon) => (
                        <p>- {addon.product_name}</p>
                      ))
                    : null}
                  <p>Catatan :</p>
                  <p>{product.notes ? product.notes : '-'}</p>
                </div>
                <div
                  style={{
                    width: '8%',
                    textAlign: 'right',
                    color: '#31353B',
                    fontSize: '0.8571428571428571rem',
                  }}
                >
                  <p>{product.qty}</p>
                </div>
                <div
                  style={{
                    width: '20%',
                    textAlign: 'right',
                    color: '#31353B',
                    fontSize: '0.8571428571428571rem',
                  }}
                >
                  <p>
                    {formatCurrency(
                      Number(product.total) / Number(product.qty)
                    )}
                  </p>
                </div>
                <div
                  style={{
                    width: '20%',
                    textAlign: 'right',
                    color: '#31353B',
                    fontSize: '0.8571428571428571rem',
                  }}
                >
                  <p>{formatCurrency(Number(product.total))}</p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="invoice-table__footer">
          <div className="info-container">
            <h6 className="subtitle">Sub total</h6>
            <p className="info">{formatCurrency(Number(data.sub_total))}</p>
          </div>
          <div className="info-container">
            <h6 className="subtitle">Pajak ({data.tax_percentage}%)</h6>
            <p className="info">{formatCurrency(Number(data.tax))}</p>
          </div>
          <div className="info-container">
            <h6 className="subtitle">
              Biaya Layanan ({data.service_percentage}%)
            </h6>
            <p className="info">{formatCurrency(Number(data.service_fee))}</p>
          </div>
          <div className="info-container">
            <h6 className="subtitle">Biaya Transaksi</h6>
            <p className="info">
              {formatCurrency(Number(data.payment_fee_customer))}
            </p>
          </div>
          <div className="info-container">
            <h6 className="subtitle">Total</h6>
            <p className="info">{formatCurrency(Number(data.total))}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Invoice;
