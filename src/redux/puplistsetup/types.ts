import { ReduxStatus } from "../types";

export interface PuplistSetupState {
    status: ReduxStatus;
    error: any;
    data: PuplistSetupResponseProps;
}

export interface PuplistSetupResponseProps {
    meta: MetaProps;
    data: PuplistSetupData[];
    message: string;
}

export interface ShowPuplistSetupState {
    status: ReduxStatus;
    error: any;
    data: ShowPuplistSetupResponseProps;
}

export interface ShowPuplistSetupResponseProps {
    meta: MetaProps;
    data: PuplistSetupData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface PuplistSetupData {
    id: number;
    pupoint_name: string;
    store_id: number;
    merchant_id: number;
    is_active: boolean;
    is_deleted: boolean;
}

export interface CreatePuplistSetupTypes {
    id: any;
    image_pupoint_setup: string;
    store_id: number;
}
