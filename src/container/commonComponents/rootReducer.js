import { combineReducers } from "@reduxjs/toolkit";
import registerFormSlice from "../components/RegisterForm/registerForm.slice";
import clientRegistrationSlice from "../components/ClientRegistration/ClientRegistrationSlice";

const rootReducer = combineReducers({
    registerFormSlice: registerFormSlice,
    clientRegSlice: clientRegistrationSlice.reducer
})

export default rootReducer;