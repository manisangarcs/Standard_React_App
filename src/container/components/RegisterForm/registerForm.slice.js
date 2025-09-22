import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    data: {},
    loading: false,
    error: {}
}
const registerFormSlice = createSlice({
    name: "CreateFormSlice",
    initialState,
    reducers: {
        IsLoading: (state, action) => {
            state.loading = !state.loading;
        },
        StoreRegisterFormData: (state,action) => {
            let data = action.payload;
            state.registerFormData = data;
            state.loading = false;
        },
        ErrorOccured: (state, action) => {
            state.error = action.payload
            state.loading = false;
        }
    }
})

export const { IsLoading, StoreRegisterFormData, ErrorOccured } = registerFormSlice.actions;
export default registerFormSlice;