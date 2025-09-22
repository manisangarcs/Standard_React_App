import { configureStore } from "@reduxjs/toolkit";
import rootSaga from "./rootSaga";
import createSagaMiddleware from "redux-saga";
import rootReducer from "./rootReducer";

const saga = createSagaMiddleware();
const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware)=> (
        getDefaultMiddleware().concat(saga)
    )
})

saga.run(rootSaga);

export default store;