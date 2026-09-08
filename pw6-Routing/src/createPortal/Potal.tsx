import { createPortal } from "react-dom";



export default function Potal({onClose} :{onClose : ()=>void}) {


  return createPortal(
    <div>

        <h1>how longe have u been there</h1>
        <button onClick={onclose}>close</button>

    </div>, document.getElementById('child-root')! 


  )
  
}
