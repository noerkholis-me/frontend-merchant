import { ReduxStatus, MetaProps } from "../types";

export interface FeeSettingState {
    status: ReduxStatus;
    error: any;
    data: FeeSettingResponseProps;
}

export interface FeeSettingResponseProps {
    meta: MetaProps;
    data: FeeSettingData[];
    message: string;
}

export interface FeeSettingData {
    id: number,
    date: string,
    tax: number,
    service: number,
    platform_fee_type: string,
    payment_fee_type: string,
    updated_by: string
}

export interface CreateFeeSettingTypes {
    tax: number,
    service: number,
    platform_fee_type: string,
    payment_fee_type: string,
    updated_by: string,
    user_type?: string,
    store_id?: number
}


// Platform Sandbox Fee Tyoes
export interface SandboxFeeState {
    status: ReduxStatus;
    error: any;
    data: SandboxFeeResponse;
}

export interface SandboxFeeResponse {
    meta: MetaProps;
    data: PlatformFee;
    message: string;
}
export interface PlatformFee {
    platform_fee: string,
    date: string,
    updated_by: string
}

export interface FeeProps {
    offset?: number;
    limit?: number;
    filter?: string;
    status?: string;
    store_id?: number;
    user_type?: string;
}