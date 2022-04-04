import { createAsyncThunk } from "@reduxjs/toolkit";
import { ProductsState, CreateProductTypes, ProductDetailState } from "./types";
import { PaginationProps } from "src/redux/types";
import ApiService from "src/services/ApiService";
import { getToken } from 'src/helper/generalFunction';

export const getAllProduct = createAsyncThunk('products/get', async (props: PaginationProps) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/product?limit=${props.limit ?? 10}&offset=${props.offset ?? 0}${props.filter ? '&filter=' + props.filter : ''}`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductsState;

    }
})

export const showProduct = createAsyncThunk('products/show', async (product_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/product/${product_id}`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductDetailState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductDetailState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductDetailState;

    }
})

export const createNewProducts = createAsyncThunk('products/post', async (props: CreateProductTypes) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.post(process.env.REACT_APP_API_URL + '/merchant/product', props, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductsState;

    }
})

// export const updateStore = createAsyncThunk('stores/put', async (props: CreateStoreType) => {
//     try {
//         const { store_name, store_phone, address, google_maps_url, province_id, area_id, city_id, suburb_id } = props
//         const response = await ApiService.put(`${process.env.REACT_APP_API_URL}/merchant/store/${props.id}`, { store_name, store_phone, address, google_maps_url, province_id, area_id, city_id, suburb_id })
//         if (response && response.data) {
//             return {
//                 data: response.data,
//                 status: "success",
//                 error: null
//             } as unknown as ProductsState;
//         } else {
//             return {
//                 data: response.data?.message,
//                 status: "empty",
//                 error: null
//             } as unknown as ProductsState;
//         }
//     } catch (err) {
//         if (err)
//             return {
//                 data: 'Something went wrong!',
//                 status: "error",
//                 error: err
//             } as unknown as ProductsState;

//     }
// })



export const removeProduct = createAsyncThunk('products/delete', async (product_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.delete(`${process.env.REACT_APP_API_URL}/merchant/product/${product_id}`, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as ProductsState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as ProductsState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as ProductsState;

    }
})