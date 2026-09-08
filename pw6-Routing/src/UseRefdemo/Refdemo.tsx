import { useRef } from "react"

function Refdemo() {
   
  const intaildata = useRef<HTMLInputElement>(null)

  const handelclick =()=>{

    intaildata.current?.focus()

  }

  return (
     <div>
          <input   ref={intaildata} placeholder="search the item"   type="text" />

          <button onClick={handelclick}>search</button>
    </div>
  )
}

export default Refdemo
