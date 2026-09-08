
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../Slice/globalstore"
import { decByAmt, decrement, incByAmt, increment } from "../Slice/counterSlice";

export default function Counter() {
  // state ki jaga kuch bhi likh sakta hai or counter (globalstore sa mila hai) and value counterslice sa mila hai bss (counter jiska ander counterReducer hai)  usak nambhi change ho sakta hai
    const count = useSelector((state:RootState)=>state.Counter.value)
    // reading the data from globalstore

    const dispatch =useDispatch();

   
  return (
    <div>Counter:{count}

    <button onClick={()=>{dispatch(increment())}}>+</button>
    
    <button onClick={()=>{dispatch(decrement())}}>-</button>
    
    <button onClick={()=>{dispatch(incByAmt(5))}}>++</button>

    <button onClick={()=>{dispatch(decByAmt(5))}}>--</button>
    </div>
  )
}
