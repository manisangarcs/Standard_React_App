import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    clientData: {},
    loading: false,
    clientRegistrationSuccess: false,
    error: false
}

const clientRegistrationSlice = createSlice({
    name: "CLIENT_REGISTRATION_SLICE",
    initialState,
    reducers: {
        StoreClientInfo: (state, action)=> {
            console.log("tag calling store")
            state.clientData = action.payload;
            state.loading = false;
            state.clientRegistrationSuccess= true;
        },
        IsLoading: (state, action)=> {
            state.loading = !state.loading;
        },
        ErrorOccured: (state, action)=> {
            state.error = true;
        }
    }
})

export const {StoreClientInfo, IsLoading, ErrorOccured} = clientRegistrationSlice.actions;
export default clientRegistrationSlice;