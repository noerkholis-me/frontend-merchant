import { ReduxStatus } from "../types";

export interface AppSettingState {
    status: ReduxStatus;
    error: any;
    data: AppSettingResponseProps;
}

export interface AppSettingResponseProps {
    meta: MetaProps;
    data: AppSettingData;
    message: string;
}

export interface ShowAppSettingState {
    status: ReduxStatus;
    error: any;
    data: ShowAppSettingResponseProps;
}

export interface ShowAppSettingResponseProps {
    meta: MetaProps;
    data: AppSettingData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface AppSettingData {
    app_logo: string
    favicon: string
    id: null
    is_deleted: false
    merchant_id: number
    merchant_name: string
    primary_color: string
    secondary_color: string
    threshold: number
}

export interface CreateAppSettingTypes {
    id: any;
    merchant_name: string;
    primary_color: string;
    secondary_color: string;
    app_logo: string;
    favicon: string;
    threshold: any;
    is_deleted: boolean;
    device?: 'KIOSK' | 'MINIPOS' | 'MOBILEQR'
}
