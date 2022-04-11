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
    brand_name: string,
    image_web: string,
    image_mobile: string,
    merchant_id: string
    is_active?: boolean
}

export interface CreateBrandTypes {
    id: any;
    data: {
        brand_name: string;
        brand_type: string;
        brand_description: string;
        is_active: boolean,
    };
    access_token?: string;
    image_web: any;
    image_mobile: any;
    icon_web: any;
    icon_mobile: any;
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