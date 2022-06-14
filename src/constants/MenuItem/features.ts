import IcDashboard from "../../assets/icons/dashboard.svg";
import IcInfo from "../../assets/icons/information.svg";
import IcOrder from "../../assets/icons/order.svg";
import IcProduct from "../../assets/icons/product.svg";
import IcReport from "../../assets/icons/report.svg";
import IcSetting from "../../assets/icons/settings.svg";
import IcStore from "../../assets/icons/store.svg";
import IcUser from "../../assets/icons/user.svg";
export interface MenuTypes {
  id: string;
  type: string;
  path: string;
  permission: string;
  text: string;
  children?: Children[];
  icon?: any;
}

interface Children {
  id: string;
  type: string;
  path: string;
  permission: string;
  text: string;
  children?: any;
}

const features: MenuTypes[] = [
  {
    id: "dashboard",
    text: "Dasbor",
    path: "/",
    type: "item",
    permission: "dashboard@isView",
    icon: IcDashboard,
  },
  {
    id: "informasi",
    text: "Informasi",
    path: "#",
    type: "collapse",
    permission: "informasi@isView",
    icon: IcInfo,
    children: [
      {
        id: "banner",
        text: "Banner",
        path: "/informasi/banner",
        type: "item",
        permission: "banner@isView",
      },
    ],
  },
  {
    id: "product",
    text: "Produk",
    path: "#",
    type: "collapse",
    permission: "products@isView",
    icon: IcProduct,
    children: [
      {
        id: "products",
        text: "Daftar Produk",
        path: "/products/product/list",
        type: "item",
        permission: "manageProduct@isView",
      },
      {
        id: "brands",
        text: "Brands",
        path: "/products/brands",
        type: "item",
        permission: "brands@isView",
      },
      {
        id: "brands",
        text: "Kategori",
        path: "/products/categories",
        type: "item",
        permission: "brands@isView",
      },
      {
        id: "productsstrore",
        text: "Produk toko",
        path: "/products/store-product",
        type: "item",
        permission: "productStore@isView",
      },
      {
        id: "productaddon",
        text: "Produk Add-On",
        path: "/products/product-addon",
        type: "item",
        permission: "productAddOn@isView",
      },
    ],
  },
  {
    id: "storesgroup",
    text: "Toko",
    path: "#",
    type: "collapse",
    permission: "stores@isView",
    icon: IcStore,
    children: [
      {
        id: "storelist",
        text: "Daftar Toko",
        path: "/stores/store/list",
        type: "item",
        permission: "addproduct@isView",
      },
      {
        id: "tabletype",
        text: "Tipe Meja",
        path: "/stores/tabletype/list",
        type: "item",
        permission: "tabletype@isView",
      },
      {
        id: "table",
        text: "Meja",
        path: "/stores/table/list",
        type: "item",
        permission: "table@isView",
      },
      {
        id: "pickuppoint",
        text: "List PuP",
        path: "/stores/pickup-point-list/list",
        type: "item",
        permission: "pickuppoint@isView",
      },
      {
        id: "pupsetup",
        text: "List PuP Setup",
        path: "/stores/pickup-point-setup/list",
        type: "item",
        permission: "pupsetup@isView",
      },
    ],
  },
  {
    id: "orders",
    text: "Penjualan",
    path: "#",
    type: "collapse",
    permission: "Orders@isView",
    icon: IcOrder,
    children: [
      {
        id: "newOrders",
        text: "Baru",
        path: "/orders/new",
        type: "item",
        permission: "newOrders@isView",
      },
      {
        id: "prosesOrders",
        text: "Proses",
        path: "/orders/process",
        type: "item",
        permission: "prosesOrders@isView",
      },
      {
        id: "readyOrders",
        text: "Siap di pickup",
        path: "/orders/ready",
        type: "item",
        permission: "readyOrders@isView",
      },
      {
        id: "sendOrders",
        text: "Dikirim",
        path: "/orders/send",
        type: "item",
        permission: "sendOrders@isView",
      },
      {
        id: "completeOrders",
        text: "Selesai",
        path: "/orders/complete",
        type: "item",
        permission: "completeOrders@isView",
      },
      {
        id: "cancelOrders",
        text: "Batal",
        path: "/orders/cancel",
        type: "item",
        permission: "cancelOrders@isView",
      },
    ],
  },
  {
    id: "finances",
    text: "Keuangan",
    path: "#",
    type: "collapse",
    permission: "keuangan@isView",
    icon: IcReport,
    children: [
      {
        id: "banks",
        text: "Bank",
        path: "/finance/bank",
        type: "item",
        permission: "bank@isView",
      },
    ],
  },
  {
    id: "reports",
    text: "Report",
    path: "#",
    type: "collapse",
    permission: "Report@isView",
    icon: IcReport,
    children: [
      {
        id: "orderreport",
        text: "Order",
        path: "/report/order",
        type: "item",
        permission: "orderReport@isView",
      },
      {
        id: "transactionreport",
        text: "Transaksi",
        path: "/report/transaction",
        type: "item",
        permission: "transactionReport@isView",
      },
    ],
  },
  {
    id: "users",
    text: "Pengguna",
    path: "#",
    type: "collapse",
    permission: "users@isView",
    icon: IcUser,
    children: [
      {
        id: "userList",
        text: "Pengguna",
        path: "/users/list",
        type: "item",
        permission: "listusers@isView",
      },
      {
        id: "role",
        text: "Role",
        path: "/users/roles",
        type: "item",
        permission: "role@isView",
      },
      {
        id: "storeaccesslist",
        text: "Akses Toko",
        path: "/users/store-access",
        type: "item",
        permission: "storeaccess@isView",
      },
    ],
  },
  {
    id: "setting",
    text: "Pengaturan",
    path: "#",
    type: "collapse",
    permission: "setting@isView",
    icon: IcSetting,
    children: [
      {
        id: "appsetting",
        text: "Pengaturan Aplikasi",
        path: "/setting/appsetting",
        type: "item",
        permission: "appsetting@isView",
      },
      {
        id: "feesetting",
        text: "Pengaturan Biaya",
        path: "/setting/feesetting",
        type: "item",
        permission: "feesetting@isView",
      },
      {
        id: "loyaltysetting",
        text: "Pengaturan Loyalti",
        path: "/setting/loyaltysetting",
        type: "item",
        permission: "loyaltysetting@isView",
      },
    ],
  },
];

export default features;
