

import './App.css'
import Counter from './component/Counter'
import Navbar from './component/Navbar'
import Useeffectdemo from './component/Useeffectdemo'
import User from './component/User'
import { usetheme } from './context/Themecontext'
import { usetheme1 } from './Revesion/Revcontext'


function App() {

    const {theme} =usetheme1()
return(

    <div  style={{background :theme === "red"?"blue":"yellow" ,  padding:"15px"}}>

        <h1>helllo</h1>
       
    </div>
    

)
}

export default App
