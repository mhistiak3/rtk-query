import { configureStore } from "@reduxjs/toolkit";
import api from "./features/api.slice";
import { setupListeners } from "@reduxjs/toolkit/query";

const store = configureStore({
    reducer:{
        [api.reducerPath]: api.reducer
    },
    middleware: (prevMiddleware)=> prevMiddleware().concat(api.middleware)
})
setupListeners(store.dispatch)
export default store