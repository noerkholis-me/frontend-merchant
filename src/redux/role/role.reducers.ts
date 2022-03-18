import { RoleState, RoleResponseProps } from './types'
import { createSlice } from '@reduxjs/toolkit'
import { getRole } from './roleService';

export const initialState: RoleState = {
    data: {} as RoleResponseProps,
    status: "loading",
    error: {}
}

export const RoleSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getRole.pending, (state) => {
                state.status = 'loading'
            })
            .addCase(getRole.fulfilled, (state, action) => {
                if (action.payload) {
                    state.data = action.payload.data;
                    state.status = action.payload.status;
                    state.error = action.payload.error
                }
            })
            .addCase(getRole.rejected, (state, action) => {
                state.status = 'error';
                state.error = action.error
            })
    }
})

export const RoleReducer = RoleSlice.reducer