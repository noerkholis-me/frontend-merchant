import { ReduxStatus } from "../types";

export interface PuplistState {
    status: ReduxStatus;
    error: any;
    data: PuplistResponseProps;
}

export interface PuplistResponseProps {
    meta: MetaProps;
    data: PuplistData[];
    message: string;
}

export interface ShowPuplistState {
    status: ReduxStatus;
    error: any;
    data: ShowPuplistResponseProps;
}

export interface ShowPuplistResponseProps {
    meta: MetaProps;
    data: PuplistData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface PuplistData {
    id: number;
    pupoint_name: string;
    store_id: number;
    merchant_id: number;
    is_active: boolean;
    is_deleted: boolean;
}

export interface CreatePuplistTypes {
    id: any;
    pupoint_name: string;
    store_id: number;
    is_active: boolean;
}
