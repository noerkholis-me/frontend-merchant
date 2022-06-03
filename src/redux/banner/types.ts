import { ReduxStatus } from "../types";

export interface BannerState {
    status: ReduxStatus;
    error: any;
    data: BannerResponseProps;
}

export interface BannerResponseProps {
    meta: MetaProps;
    data: BannerData[];
    message: string;
}

export interface ShowBannerState {
    status: ReduxStatus;
    error: any;
    data: ShowBannerResponseProps;
}

export interface ShowBannerResponseProps {
    meta: MetaProps;
    data: BannerData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface BannerData {
    id: number,
    isDeleted: boolean | null,
    banner_name: string,
    banner_image_web: string,
    banner_image_mobile: string,
    merchant_id: string,
    is_active: boolean,
    date_from: string,
    date_to: string,
    active: boolean,
    deleted: boolean,
}

export interface CreateBannerTypes {
    id: any,
    data: DataBannerTypes,
    access_token: string,
}

export interface DataBannerTypes{ 
    banner_name?: string,
    banner_image_web?: string,
    banner_image_mobile?: string,
    is_active?: boolean,
    is_deleted?: boolean,
    date_from?: any,
    date_to?: any,
}