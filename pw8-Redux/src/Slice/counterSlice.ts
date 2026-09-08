import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type countertype={
   
    value:number

}
const initialState:countertype = {

    value:0

}
const counterSlice = createSlice({

    name:"Counter",
    initialState,      // sala spelling sahi honni chiaya yha varna nhi chla ga

    reducers:{
        
        increment:(state)=>{
              state.value+=1;
        },
        decrement:(state)=>{
            state.value-=1;
        },
        incByAmt:(state,action :PayloadAction<number>)=>{
            state.value+=action.payload

        },
        decByAmt:(state,action :PayloadAction<number>)=>{
            // jo deta perameter m ata hai vo (action k payload m ata hai)
            // ya is liya dusra function sa alag hai kyu ki ya perameter le rha hai  

            if(state.value-action.payload<0){

                return
            }
            state.value-=action.payload

        }
    }
})
export const {increment,decByAmt,decrement,incByAmt} = counterSlice.actions
export default counterSlice.reducer