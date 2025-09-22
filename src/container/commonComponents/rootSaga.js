import { all } from "redux-saga/effects"
import registerFormSaga from "../components/RegisterForm/registerForm.saga"
import clientRegistrationSaga from "../components/ClientRegistration/ClientRegistrationSaga"

export default function* rootSaga(){
    yield all([
        registerFormSaga(),
        clientRegistrationSaga()
    ])
} 

