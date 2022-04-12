import { createAsyncThunk } from "@reduxjs/toolkit";
import { BrandState, CreateBrandTypes, ShowBrandState } from "./types";
import ApiService from "src/services/ApiService";
import axios from "axios";
import { getToken } from 'src/helper/generalFunction';

export interface RoleListProps {
    offset?: number;
    limit?: number;
    filter?: string;
}

export const getBrand = createAsyncThunk('brands/get', async (props: RoleListProps) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/brand/list?limit=${props.limit ?? 0}&offset=${props.offset ?? 0}${props.filter ? '&filter=' + props.filter : ''}`, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as BrandState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as BrandState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as BrandState;

    }
})

export interface ShowRoleProps {
    brand_id: number;
    access_token: string;
}

export const createBrand = createAsyncThunk('brands/post', async (props: CreateBrandTypes) => {
    try {
        const { data, image_web, image_mobile, icon_web, icon_mobile } = props;
        let formDataCreate = new FormData();
        formDataCreate.append('image_web', image_web);
        formDataCreate.append('image_mobile', image_mobile);
        formDataCreate.append('icon_web', icon_web);
        formDataCreate.append('icon_mobile', icon_mobile);
        formDataCreate.append('data', JSON.stringify({
            brand_name: data.brand_name,
            brand_description: data.brand_description,
            brand_type: data.brand_type,
            is_active: data.is_active
        }));
        const response = await axios.post(process.env.REACT_APP_API_URL + '/merchant/brand', formDataCreate, {
            headers: {
                api_key: process.env.REACT_APP_API_KEY,
                token: getToken(),
                "Content-Type": 'multipart/form-data',
            }
        })
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as BrandState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as BrandState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as BrandState;

    }
});

export const updateBrand = createAsyncThunk('brands/update', async (props: CreateBrandTypes) => {
    try {
        const { data, image_web, image_mobile, icon_web, icon_mobile } = props;
        let formDataUpdate = new FormData();
        formDataUpdate.append('image_web', image_web);
        formDataUpdate.append('image_mobile', image_mobile);
        formDataUpdate.append('icon_web', icon_web);
        formDataUpdate.append('icon_mobile', icon_mobile);
        formDataUpdate.append('data', JSON.stringify({
            brand_name: data.brand_name,
            brand_description: data.brand_description,
            brand_type: data.brand_type,
            is_active: data.is_active
        }));
        const response = await axios.put(`${process.env.REACT_APP_API_URL}/merchant/brand/${props.id}/update`, formDataUpdate, {
            headers: {
                api_key: process.env.REACT_APP_API_KEY,
                token: getToken(),
                "Content-Type": 'multipart/form-data',
            }
        })
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as BrandState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as BrandState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as BrandState;

    }
})

export interface DeleteBrandProps {
    brand_id: number;
    access_token: string;
}

export const removeBrand = createAsyncThunk('brands/delete', async (props: DeleteBrandProps) => {
    try {
        const response = await axios.delete(`${process.env.REACT_APP_API_URL}/merchant/brand/${props.brand_id}/delete`, {
            headers: {
                api_key: process.env.REACT_APP_API_KEY,
                token: getToken(),
                "Content-Type": 'application/json',
            }
        })
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as BrandState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as BrandState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as BrandState;

    }
})