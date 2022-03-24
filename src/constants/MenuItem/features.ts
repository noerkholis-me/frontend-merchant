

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
        id: 'brands',
        text: 'Brands',
        path: '#',
        type: 'item',
        permission: 'brands@isView'
    },
    {
        id: 'product',
        text: 'Products',
        path: '#',
        type: 'collapse',
        permission: 'products@isView',
        children: [
            {
                id: 'brands',
                text: 'Brands',
                path: '/products/brands',
                type: 'item',
                permission: 'brands@isView',
            },
            {
                id: 'manageproducts',
                text: 'Manage Products',
                path: '#',
                type: 'item',
                permission: 'manageProduct@isView',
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
        id: 'orders',
        text: 'Orders',
        path: '#',
        type: 'collapse',
        permission: 'Orders@isView',
        children: [
            {
                id: 'addOrders',
                text: 'Add Orders',
                path: '#',
                type: 'item',
                permission: 'addOrders@isView',
            },
            {
                id: 'newOrder',
                text: 'New Orders',
                path: '#',
                type: 'item',
                permission: 'newOrder@isView',
            }
        ]
    },
    {
        id: 'topsalesreport',
        text: 'Top Sales Report',
        path: '#',
        type: 'item',
        permission: 'topSales@isView'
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