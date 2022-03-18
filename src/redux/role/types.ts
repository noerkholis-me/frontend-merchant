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
    description: string,
    merchant_id: string
}
