
import './App.css'
const users = [
  {
    id: 1,
    name: "Harsh",
    age: 21,
  },
  {
    id: 2,
    name: "Rahul",
    age: 22,
  },
  {
    id: 3,
    name: "Priya",
    age: 20,
  },
  {
    id: 4,
    name: "Aman",
    age: 23,
  },
];

const movies = [
  "The Shawshank Redemption",
  "The Godfather",
  "The Dark Knight",
  "Inception",
  "Interstellar",
  "Fight Club",
  "Forrest Gump",
  "The Matrix",
  "The Lord of the Rings: The Return of the King",
  "Gladiator",
];

function Header(props){

  return(
    <div> <h1> ur daddy  {props.name}
     {props.age}
// {props.movie}
    </h1>
  
    
      </div>
    
  )
}

//const user = {name :"harsh" ,id:1}
//const user = null
function App() {
 
  return (
   
    <div>
      
      {/* {user ? <h1>{user.name}</h1> : <h1>login my buddy</h1>} */}


     {users.map((po)=>{
      console.log(po);
      
      return <Header key={po.id}
        name ={po.name}
        age ={po.age} 
        />
     })}
     
{/*     
      {movies.map((p,idx)=>{


      return <Header   movie = {p}
       idx ={idx} />
      }) } */}


    </div>
   
 
    )
}



export default App
