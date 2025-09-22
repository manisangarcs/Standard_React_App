import { takeLatest } from "redux-saga/effects";

export function* regFormInitialDataLoad(actions){

}
export default function* registerFormSaga(){
    yield takeLatest("REGISTERFORM_FETCH_INITIAL_DATA",regFormInitialDataLoad)
}