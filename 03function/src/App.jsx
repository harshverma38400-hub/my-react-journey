
import './App.css'



function App() {

    const onMouse = () => {
        console.log("hoya");
      };
    const onClick=()=>{
        console.log("hello");};

      function onchange(){
        console.log("hehe");
        
      }
      function ipchange(v){
        console.log(v);
        
      }  
      function onwheel(em){
if(em>0){
    console.log("yuhu");
    
}
else{
    console.log("pirates");
    
}
       
        
      }

 return (

 <div  onWheel={(em)=>{
    onwheel(em.deltaY) } }>
{/*  
        <div className='o'></div>
        <div className='n'></div>
        <div className='e'></div> 
     */}
     <input  onChange={(em)=>{
        ipchange(em.target.value)
        
    }} type="text" placeholder='wassup' /> 
        

 </div>
 
)
}

export default App
