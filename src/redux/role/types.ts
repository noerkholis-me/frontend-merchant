import { ReduxStatus } from "../types";

export interface RoleState {
    status: ReduxStatus;
    error: any;
    data: RoleResponseProps;
}

export interface RoleResponseProps {
    meta: MetaProps;
    data: RoleData[];
    message: string;
}

export interface ShowRoleState {
    status: ReduxStatus;
    error: any;
    data: ShowRoleResponseProps;
}

export interface ShowRoleResponseProps {
    meta: MetaProps;
    data: RoleData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface RoleData {
    id: number,
    isDeleted: boolean | null,
    name: string,
    key: string,
    is_cashier: boolean,
    description: string,
    merchant_id: string
    features?: any
}

export interface CreateRoleTypes {
    [x: string]: any;
    name: string;
    access_token: string;
    key: string;
    is_cashier: boolean;
    description: string;
    features: FeatureProps[]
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