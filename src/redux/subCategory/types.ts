import { ReduxStatus } from "../types";
import { SubCategoryData as LeveThreeCategoryType } from "../subCategoryLevel3";

export interface SubCategoryState {
    status: ReduxStatus;
    error: any;
    data: SubCategoryResponseProps;
}

export interface SubCategoryResponseProps {
    meta: MetaProps;
    data: SubCategoryData[];
    message: string;
}

export interface ShowSubCategoryState {
    status: ReduxStatus;
    error: any;
    data: ShowSubCategoryResponseProps;
}

export interface ShowSubCategoryResponseProps {
    meta: MetaProps;
    data: SubCategoryData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface SubCategoryData {
    id: number,
    subcategory_name: string,
    image_web: string,
    image_mobile: string,
    is_deleted: boolean,
    is_active: boolean,
    subsCategory?: LeveThreeCategoryType[]
}

export interface CreateSubCategoryTypes {
    id: any;
    data: {
        subcategory_name: string;
        is_active: boolean,
        image_web: any;
        image_mobile: any;
    };
    access_token: string;
}
