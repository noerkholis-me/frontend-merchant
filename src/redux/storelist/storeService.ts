import { createAsyncThunk } from "@reduxjs/toolkit";
import { StoreListState, CreateStoreType, StoreDetailState } from "./types";
import { PaginationProps } from "src/redux/types";
import ApiService from "src/services/ApiService";
import { getToken } from 'src/helper/generalFunction';

export const getAllStore = createAsyncThunk('stores/get', async (props: PaginationProps) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/store?limit=${props.limit ?? 10}&offset=${props.offset ?? 0}${props.filter ? '&filter=' + props.filter : ''}`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as StoreListState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as StoreListState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as StoreListState;

    }
})

// export interface ShowRoleProps {
//     role_id: number;
//     access_token: string;
// }

export const showDetailStore = createAsyncThunk('stores/show', async (store_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(`${process.env.REACT_APP_API_URL}/merchant/store/${store_id}`, config)

        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as StoreDetailState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as StoreDetailState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as StoreDetailState;

    }
})

export const createNewStore = createAsyncThunk('stores/post', async (props: CreateStoreType) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.post(process.env.REACT_APP_API_URL + '/merchant/store', props, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as StoreListState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as StoreListState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as StoreListState;

    }
})

export const updateStore = createAsyncThunk('stores/put', async (props: CreateStoreType) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const { store_name, store_phone, address, google_maps_url, province_id, area_id, city_id, suburb_id } = props
        const response = await ApiService.put(`${process.env.REACT_APP_API_URL}/merchant/store/${props.id}`, { store_name, store_phone, address, google_maps_url, province_id, area_id, city_id, suburb_id }, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as StoreListState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as StoreListState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as StoreListState;

    }
})



export const removeStore = createAsyncThunk('stores/delete', async (store_id: number) => {
    try {
        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.delete(`${process.env.REACT_APP_API_URL}/merchant/store/${store_id}`, config)
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as StoreListState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as StoreListState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as StoreListState;

    }
})