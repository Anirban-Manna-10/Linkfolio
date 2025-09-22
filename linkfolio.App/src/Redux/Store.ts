import { configureStore } from '@reduxjs/toolkit'
import counterSlice from './Slices/counter';
import userDataSlice from './Slices/UserDataStore';

export const store = configureStore({
    reducer: {
        counter : counterSlice,
        userDataStore : userDataSlice
    },
});

export type RootStore = ReturnType<typeof store.getState>;
export type AppDispatch =typeof store.dispatch;