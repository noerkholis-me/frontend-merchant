import { ReduxStatus } from "../types";

export interface BrandState {
    status: ReduxStatus;
    error: any;
    data: BrandResponseProps;
}

export interface BrandResponseProps {
    meta: MetaProps;
    data: BrandData[];
    message: string;
}

export interface ShowBrandState {
    status: ReduxStatus;
    error: any;
    data: ShowBrandResponseProps;
}

export interface ShowBrandResponseProps {
    meta: MetaProps;
    data: BrandData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface BrandData {
    id: number,
    isDeleted: boolean | null,
    name: string,
    key: string,
    description: string,
    merchant_id: string
    features?: any
}

export interface CreateBrandTypes {
    id: any;
    data: {
        brand_name : string;
        is_active: boolean,
    };
    access_token: string;
    image_web : any;
    image_mobile: any;
}

interface FeatureProps {
    feature_id: number,
    feature_name: string,
    key: string,
    is_view: boolean,
    is_add: boolean,
    is_edit: boolean,
    is_delete: boolean
}