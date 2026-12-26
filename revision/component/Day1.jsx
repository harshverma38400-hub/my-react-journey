
export default function Day1(){


    const onchange=(em)=>{
        console.log(em);
        
    }
    const onwheel =(em)=>{
        if(0>em)
             {
                console.log("yup")
            }

        else(0<em)
        {
             console.log("nope");  
     }
        
        
    }

    return(
        <div onWheel={(em)=>{
            onwheel(em.deltaY)
        }}  style={{height:"200vh",background:"blue"}}>
            <input  onChange={(em)=>{onchange(em.target.value)}} type="text" />

        </div>
    )
}

