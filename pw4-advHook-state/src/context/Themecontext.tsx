// usecontext api

import { createContext, ReactNode, useContext, useState } from "react"

type Theme = "light" |"dark"  //type TypeScript ko batata hai ki kisi variable ya object me kis type ka data aana chahiye.
type Themecontexttype={
    theme : Theme;
    toggleTheme : ()=> void;
}
 export const Themecontext = createContext<Themecontexttype | undefined>(undefined)

type props ={
    children : ReactNode
}

export const Themeprovider = ({children}:props) =>{ // its conponent

    const [color,settheme]=useState<Theme>("light")
        
   const toggleTheme =() =>{
    settheme(prev=>prev ==="light"?"dark":"light")
   }

   return (
    <Themecontext.Provider value ={{theme:color ,toggleTheme}}>
              {children}
    </Themecontext.Provider>
   )



}

export const usetheme =()=>{

    const context =useContext(Themecontext)
    if(!context){
        throw new Error("usetheme use inside the provider")
    }

    return context
}