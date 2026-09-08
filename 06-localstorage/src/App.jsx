
import './App.css'

function App() {
 
//localStorage.clear()  // to clear the local storge  same for session
 //localStorage.setItem('name','harsh') // its use add the data in local storage  and key & value deni padti 

 const faa = localStorage.getItem('user')
 console.log(faa);
 
  
  return (

  <div>hello</div>

) 

  }

export default App
