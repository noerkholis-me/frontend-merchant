import { createAsyncThunk } from "@reduxjs/toolkit";
import { AuthState, AuthLoginProps } from "./types";

export const AuthLogin = createAsyncThunk('auth/login', async (props: AuthLoginProps) => {
    try {
        if (props.email === 'registered@gmail.com' && props.password === 'password') {
            return {
                data: {
                    ...props,
                    isAuthenticated: true
                },
                status: "success",
                error: null
            } as AuthState;
        } else {
            return {
                data: 'Email or password is incorret',
                status: "error",
                error: null
            } as AuthState;
        }
    } catch (err) {
        return {
            data: 'Something went wrong!',
            status: "error",
            error: err
        } as AuthState;

    }
})

export const AuthLogout = createAsyncThunk('auth/login', async (props: AuthLoginProps) => {
    try {
        return {
            data: {
                ...props,
                isAuthenticated: false
            },
            status: "success",
            error: null
        } as AuthState;
    } catch (err) {
        return {
            data: 'Something went wrong!',
            status: "error",
            error: err
        } as AuthState;

    }
})