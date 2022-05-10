import { FeeSettingState, FeeSettingResponseProps,SandboxFeeState, SandboxFeeResponse } from './types'
import { createSlice } from '@reduxjs/toolkit'
import { getFeeSetting, createFeeSetting, getSandboxFeeConfig } from './feesetting.services';

export const initialState: SandboxFeeState = {
    data: {} as SandboxFeeResponse,
    status: "loading",
    error: {}
}

export const SandboxFeeSlice = createSlice({
    name: 'sandboxfee',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getSandboxFeeConfig.pending, (state) => {
                state.status = 'loading'
            })
            .addCase(getSandboxFeeConfig.fulfilled, (state, action) => {
                if (action.payload) {
                    state.data = action.payload.data;
                    state.status = action.payload.status;
                    state.error = action.payload.error
                }
            })
            .addCase(getSandboxFeeConfig.rejected, (state, action) => {
                state.status = 'error';
                state.error = action.error
            })
    }
})

export const AppSettingReducer = SandboxFeeSlice.reducer