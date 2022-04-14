import { ReduxStatus } from "../types";

export interface CategoryState {
    status: ReduxStatus;
    error: any;
    data: CategoryResponseProps;
}

export interface CategoryResponseProps {
    meta: MetaProps;
    data: CategoryData[];
    message: string;
}

export interface ShowCategoryState {
    status: ReduxStatus;
    error: any;
    data: ShowCategoryResponseProps;
}

export interface ShowCategoryResponseProps {
    meta: MetaProps;
    data: CategoryData;
    message: string;
}


export interface MetaProps {
    total: number;
    offset: number;
    limit: number;
}

export interface CategoryData {
    id: number,
    isDeleted: boolean | null,
    category_name: string,
    image_web: string,
    image_mobile: string,
    merchant_id: string,
    is_active?: boolean,
    subCategory?: SubCategoryProps[]
}

export interface CreateBrandTypes {
    id: any;
    data: {
        category_name : string;
        is_active: boolean,
        image_web : any;
        image_mobile: any;
    };
    access_token: string;
}

interface SubCategoryProps {
    id: number,
    subcategory_name: string,
    image_web: string,
    image_mobile: string,
    is_deleted: boolean,
    is_active: boolean,
}