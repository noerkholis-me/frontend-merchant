import { ReduxStatus } from "../types";

export interface AuthState {
    status: ReduxStatus;
    error: any;
    data: AuthData;
}

export interface AuthLoginProps {
    email: string;
    password: string;
}

export interface AuthData {
    access_token: string;
    expired_date: string;
    user_type: string;
    profile_data: ProfileData;
    features_and_permissions: FeaturePermissionProps[];
    isAuthenticated: boolean;
}

export interface ProfileData {
    gender: string;
    name: string
    logo: string
    display: boolean;
    type: string
    status: string
    province: string
    address: string
    phone: string
    story: string;
    url: string;
    anchor: boolean;
    rating: string;
    balance: number;
    resetTime: string;
    active: boolean;
    email: string
    birth_date: string;
    full_name: string;
    domain: string;
    account_number: string;
    account_alias: string;
    merchant_code: string
    company_name: string;
    city_name: string;
    postal_code: string
    commission_type: string;
    meta_description: string;
    merchant_url_page: string;
    url_banner: string;
    quick_response: string;
    product_availability: string;
    product_quality: string;
    count_rating: number;
    is_active: boolean;
    store_access?: StoreAccessProps;
    first_name?: string;
    last_name?: string;
}

export interface StoreAccessProps {
    id: number,
    user_merchant_id: number,
    user_name: string,
    merchant_id: number,
    is_active: boolean,
    data_store: UserDataStore[]
}

export interface UserDataStore {
    store_id: number,
    store_name: string,
    is_active: boolean

}

export interface FeaturePermissionProps {
    feature_name: string
    is_view: boolean
    is_add: boolean
    is_edit: boolean
    is_delete: boolean

}