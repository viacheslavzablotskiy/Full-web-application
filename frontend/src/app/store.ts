import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore, FLUSH, REGISTER, REHYDRATE, PAUSE, PERSIST, PURGE} from "redux-persist";
import { rootReduser, type RootAction, type RootStateRedusers } from "./reducers";
import storage from 'redux-persist/lib/storage';
import { ApiSlice } from "./apiSlice";
import { createEpicMiddleware, type EpicMiddleware } from "redux-observable";
import { rootEpic } from "./epicSettings/mainEpicSettings";


const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['auth', 'posts', 'users', 'comments'],
    blacklist: [ApiSlice.reducerPath] 
}

const EpicMiddleware: EpicMiddleware<RootAction, RootAction, RootStateRedusers> = createEpicMiddleware<RootAction, RootAction, RootStateRedusers>()

const persistedReduser = persistReducer(persistConfig, rootReduser)

export const store = configureStore({
    reducer: persistedReduser,
    devTools: import.meta.env.MODE !== 'production',
    middleware: getDefaultMiddleware => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        }
    }).concat(ApiSlice.middleware).concat(EpicMiddleware)
})

EpicMiddleware.run(rootEpic)


export const persister = persistStore(store)

export type AppStore = typeof store;

export type AppDispath = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>