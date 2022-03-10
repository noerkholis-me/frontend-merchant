import { ReduxStatus } from "../types";

export interface AuthState {
    status: ReduxStatus;
    error: any;
    data: any;
}

export interface AuthLoginProps {
    email: string;
    password: string;
}