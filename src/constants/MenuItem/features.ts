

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
        text: 'Dashboard',
        path: '/',
        type: 'item',
        permission: 'dashboard@isView'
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
                text: 'Merk',
                path: '/products/brands',
                type: 'item',
                permission: 'brands@isView',
            }
        ]
    },
    {
        id: 'storesgroup',
        text: 'Stores',
        path: '#',
        type: 'collapse',
        permission: 'stores@isView',
        children: [
            {
                id: 'storelist',
                text: 'Store',
                path: '/stores/store/list',
                type: 'item',
                permission: 'addproduct@isView',
            }
        ]
    },
    {
        id: 'users',
        text: 'Users',
        path: '#',
        type: 'collapse',
        permission: 'users@isView',
        children: [
            {
                id: 'userList',
                text: 'User',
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
                text: 'Store Access',
                path: '/users/store-access',
                type: 'item',
                permission: 'storeaccess@isView',
            }
        ]
    },
]

export default features;