import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice"

 export const globalstore = configureStore({
    
    reducer:{
        Counter: counterReducer
        //  item : itemReducer AApna Aap bhi de sakta ho name and asa store kra sakta hai global m 
    }
 })

 export type RootState = ReturnType<typeof globalstore.getState>