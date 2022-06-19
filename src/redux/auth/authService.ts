import { createAsyncThunk } from "@reduxjs/toolkit";
import { AuthState, AuthLoginProps, AuthData } from "./types";
import axios from "axios";
import ApiService from "src/services/ApiService";
import { getToken } from "src/helper/generalFunction";

export const AuthLogin = createAsyncThunk('auth/login', async (props: AuthLoginProps) => {
    try {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}/merchants/session/login`, {
            email: props.email,
            password: props.password,
            device_model: 'WEB',
            device_type: 'WEB',
            device_id: 1
        }, {
            headers: {
                api_key: 'Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e'
            }
        }
        )

        if (response && response.data) {
            return {
                data: {
                    ...response.data?.data,
                    isAuthenticated: true
                } as AuthData,
                status: "success",
                error: null
            } as AuthState;
        } else {
            return {
                data: 'Wrong email or password',
                status: "error",
                error: null
            } as unknown as AuthState;

        }
    } catch (err) {
        return {
            data: 'Something went wrong!',
            status: "error",
            error: err
        } as unknown as AuthState;

    }
})

export const AuthLogout = createAsyncThunk('auth/logout', async () => {
    try {

        const config = {
            headers: {
                token: getToken()
            }
        };
        const response = await ApiService.get(process.env.REACT_APP_API_URL + '/merchants/session/logout', config)

        if (response && response.data) {
            return {
                data: {
                    ...response.data,
                    isAuthenticated: false
                },
                status: "success",
                error: null
            } as unknown as AuthState;
        } else {
            return {
                data: response.data?.message,
                status: "empty",
                error: null
            } as unknown as AuthState;
        }
    } catch (err) {
        return {
            data: 'Something went wrong!',
            status: "error",
            error: err
        } as unknown as AuthState;

    }
})

export const AuthForgotPassword = createAsyncThunk('auth/forgot-password', async (email: string) => {
    try {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}/merchants/session/forgot_password`, {
            email: email
        }, {
            headers: {
                api_key: 'Basic 15cb7ebf9-3dcc-h28s-b056-2522c1eed03e'
            }
        }
        )

        if (response && response.status === 200) {
            return {
                data: {
                    vaidEmail: true
                },
                status: "success",
                error: null
            } as unknown as AuthState;
        }
    } catch (err) {
        return {
            data: 'Something went wrong!',
            status: "error",
            error: err
        } as unknown as AuthState;

    }
})