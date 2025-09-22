import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Ilogin } from "../../../components/Interfaces/LoginResponse";

const initialData : Ilogin = {
    token : '',
    userId : '',
    email : '',
    name : '',
    role : ''
};

export const  userDataSlice = createSlice({
    name : 'userDataStore',
    initialState: initialData,
    reducers : {
        setUserData : (state, action : PayloadAction<Ilogin>) => {
            state = action.payload;
            return state;
        },
        removeUserData : (state) => {
            state = initialData;
            return state;
        },
        updateUserData : (state, action : PayloadAction<Partial<Ilogin>>) => {
            state = {...state, ...action.payload};
            return state;
        }
    }
});

export const {setUserData , removeUserData , updateUserData } = userDataSlice.actions;
export default userDataSlice.reducer;