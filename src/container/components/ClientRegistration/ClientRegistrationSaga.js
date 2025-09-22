import { takeLatest, call, put } from "redux-saga/effects";
import { ErrorOccured, StoreClientInfo } from "./ClientRegistrationSlice";
import { ClientRegistrationInitialService } from "./ClientRegistrationService";

export function* clientRegInitialDataLoad(actions){
    try{
        const clientIntialData = yield call(ClientRegistrationInitialService,actions.payload)
        yield put(StoreClientInfo(clientIntialData))
    }
    catch(e){   
        yield put(ErrorOccured())
    }
}

export default function* clientRegistrationSaga(){
    yield takeLatest("FETCH_CLIENT_INFO_INITIAL_DATA_LOAD",clientRegInitialDataLoad)
}