import {configureStore} from "@reduxjs/toolkit"
// import counterReducer from "../slices/counterSlice"
import { dummyDataApi } from "../apis/dummyDataApi"

export const store = configureStore({
    reducer: {
        // counter : counterReducer,
        [dummyDataApi.reducerPath] : dummyDataApi.reducer
    },
    middleware: (getDefaultMiddleware)=>
        getDefaultMiddleware().concat(dummyDataApi.middleware)
}) 