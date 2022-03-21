import { ReduxStatus, MetaProps } from "../types";

export interface FeatureState {
    status: ReduxStatus;
    error: any;
    data: FeatureResponse;
}

export interface FeatureResponse {
    meta: MetaProps;
    data: FeaturesData[];
    message: string;
}

export interface FeaturesData {
    id: number,
    name: string,
    key: string,
    section: string,
    description: string,
    is_active: boolean,
    is_merchant: boolean
    is_view?: boolean
    is_create?: boolean
    is_update?: boolean
    is_delete?: boolean
}