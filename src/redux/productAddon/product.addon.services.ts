import { createAsyncThunk } from "@reduxjs/toolkit";
import { ProductAddOnsState, CreateproductAddOns, ProductAddOnsDetailState } from "./types";
import { PaginationProps } from "src/redux/types";
import ApiService from "src/services/ApiService";
import { getToken } from 'src/helper/generalFunction';

export const getProductAddons = createAsyncThunk('products-addons/get', async (props: PaginationProps) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/productassign/list?limit=${props.limit ?? 10}&offset=${props.offset ?? 0}${props.filter ? '&filter=' + props.filter : ''}`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsState;

    }
})

export const getDetailProductAddOns = createAsyncThunk('products-addons/show', async (product_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/productassign/${product_id}/data/detail`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsDetailState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsDetailState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsDetailState;

    }
})

export const assignProductStore = createAsyncThunk('products-addons/assign', async (props: CreateproductAddOns) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.post(process.env.REACT_APP_API_URL + '/merchant/productstore',
            props, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsState;

    }
})

export const updateProductStore = createAsyncThunk('products-store/update', async (props: CreateproductAddOns) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.put(process.env.REACT_APP_API_URL + '/merchant/productstore/' + props.product_id, props, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsState;

    }
})


export interface UpdateStatusProps {
    id: number;
    is_active: boolean;
}

export const updateStatus = createAsyncThunk('product-stores/updatestatus', async (props: UpdateStatusProps) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const { is_active, id } = props
        const response = await ApiService.put(`${process.env.REACT_APP_API_URL}/merchant/productstore/${id}/status`, { is_active }, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsState;

    }
})

export const removeProductStore = createAsyncThunk('products-store/delete', async (product_store_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.delete(`${process.env.REACT_APP_API_URL}/merchant/productstore/${product_store_id}`, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductAddOnsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductAddOnsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductAddOnsState;

    }
})
