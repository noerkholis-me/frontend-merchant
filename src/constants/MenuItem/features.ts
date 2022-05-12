

export interface MenuTypes {
    id: string;
    type: string;
    path: string;
    permission: string;
    text: string;
    children?: Children[];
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
        id: 'dashboard',
        text: 'Dasbor',
        path: '/',
        type: 'item',
        permission: 'dashboard@isView'
    },
    {
        id: 'informasi',
        text: 'Informasi',
        path: '#',
        type: 'collapse',
        permission: 'informasi@isView',
        children: [
            {
                id: 'banner',
                text: 'Banner',
                path: '/informasi/banner',
                type: 'item',
                permission: 'banner@isView',
            },
        ]
    },
    {
        id: 'product',
        text: 'Produk',
        path: '#',
        type: 'collapse',
        permission: 'products@isView',
        children: [
            {
                id: 'products',
                text: 'Daftar Produk',
                path: '/products/product/list',
                type: 'item',
                permission: 'manageProduct@isView',
            },
            {
                id: 'brands',
                text: 'Brands',
                path: '/products/brands',
                type: 'item',
                permission: 'brands@isView',
            },
            {
                id: 'brands',
                text: 'Kategori',
                path: '/products/categories',
                type: 'item',
                permission: 'brands@isView',
            },
            {
                id: 'productsstrore',
                text: 'Produk toko',
                path: '/products/store-product',
                type: 'item',
                permission: 'productStore@isView',
            },
            {
                id: 'productaddon',
                text: 'Produk Add-On',
                path: '/products/product-addon',
                type: 'item',
                permission: 'productAddOn@isView',
            }
        ]
    },
    {
        id: 'storesgroup',
        text: 'Toko',
        path: '#',
        type: 'collapse',
        permission: 'stores@isView',
        children: [
            {
                id: 'storelist',
                text: 'Daftar Toko',
                path: '/stores/store/list',
                type: 'item',
                permission: 'addproduct@isView',
            },
            {
                id: 'tabletype',
                text: 'Tipe Meja',
                path: '/stores/tabletype/list',
                type: 'item',
                permission: 'tabletype@isView',
            },
            {
                id: 'table',
                text: 'Meja',
                path: '/stores/table/list',
                type: 'item',
                permission: 'table@isView',
            },
            {
                id: 'pickuppoint',
                text: 'List PuP',
                path: '/stores/pickup-point-list/list',
                type: 'item',
                permission: 'pickuppoint@isView',
            },
            {
                id: 'pupsetup',
                text: 'List PuP Setup',
                path: '/stores/pickup-point-setup/list',
                type: 'item',
                permission: 'pupsetup@isView',
            }
        ]
    },
    {
        id: 'orders',
        text: 'Penjualan',
        path: '#',
        type: 'collapse',
        permission: 'Orders@isView',
        children: [
            {
                id: 'addOrders',
                text: 'Tambah Penjualan',
                path: '#',
                type: 'item',
                permission: 'addOrders@isView',
            },
            {
                id: 'newOrder',
                text: 'Penjualan Baru',
                path: '#',
                type: 'item',
                permission: 'newOrder@isView',
            }
        ]
    },
    {
        id: 'topsalesreport',
        text: 'Laporan Penjualan Teratas',
        path: '#',
        type: 'item',
        permission: 'topSales@isView'
    },
    {
        id: 'users',
        text: 'Pengguna',
        path: '#',
        type: 'collapse',
        permission: 'users@isView',
        children: [
            {
                id: 'userList',
                text: 'Pengguna',
                path: '/users/list',
                type: 'item',
                permission: 'listusers@isView',
            },
            {
                id: 'role',
                text: 'Role',
                path: '/users/roles',
                type: 'item',
                permission: 'role@isView',
            },
            {
                id: 'storeaccesslist',
                text: 'Akses Toko',
                path: '/users/store-access',
                type: 'item',
                permission: 'storeaccess@isView',
            }
        ]
    },
    {
        id: 'setting',
        text: 'Pengaturan',
        path: '#',
        type: 'collapse',
        permission: 'setting@isView',
        children: [
            {
                id: 'appsetting',
                text: 'Pengaturan Aplikasi',
                path: '/setting/appsetting',
                type: 'item',
                permission: 'appsetting@isView',
            },
            {
                id: 'feesetting',
                text: 'Pengaturan Biaya',
                path: '/setting/feesetting',
                type: 'item',
                permission: 'feesetting@isView',
            },
        ]
    },
]

export default features;