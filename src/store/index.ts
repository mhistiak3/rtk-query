import { configureStore } from "@reduxjs/toolkit";
import api from "./features/api.slice";

const store = configureStore({
    reducer:{
        [api.reducerPath]: api.reducer
    },
    middleware: (prevMiddleware)=> prevMiddleware().concat(api.middleware)
})

export default store