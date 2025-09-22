import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore, FLUSH, REGISTER, REHYDRATE, PAUSE, PERSIST, PURGE} from "redux-persist";
import { rootReduser } from "./reducers";
import storage from 'redux-persist/lib/storage';
import { ApiSlice } from "./apiSlice";


const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['auth'],
    blacklist: [ApiSlice.reducerPath] 
}


const persistedReduser = persistReducer(persistConfig, rootReduser)



export const store = configureStore({
    reducer: persistedReduser,
    middleware: getDefaultMiddleware => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        }
    }).concat(ApiSlice.middleware)
})



export const persister = persistStore(store)

export type AppStore = typeof store;

export type AppDispath = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>