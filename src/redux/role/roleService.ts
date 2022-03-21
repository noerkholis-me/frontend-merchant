import { createAsyncThunk } from "@reduxjs/toolkit";
import { RoleState } from "./types";
import axios from "axios";

export const getRole = createAsyncThunk('role/get', async (access_token: string) => {
    try {
        const response = await axios.get(process.env.REACT_APP_API_URL + '/merchant/role/list', {
            headers: {
                api_key: 'Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e',
                token: access_token
            }
        })
        if (response && response.data) {
            return {
                data: response.data,
                status: "success",
                error: null
            } as unknown as RoleState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as RoleState;
        }
    } catch (err) {
        if (err)
            return {
                data: 'Something went wrong!',
                status: "error",
                error: err
            } as unknown as RoleState;

    }
})