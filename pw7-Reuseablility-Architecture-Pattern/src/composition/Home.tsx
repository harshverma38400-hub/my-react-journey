import User from "../HOC/User"
import WithLoading from "../HOC/WithLoading"



function Home() {
  const UserWithLoading =WithLoading(User)         // yha sa sab se phele start hot hai 
  return (

    
    <div>
   Home
     < UserWithLoading name="Harsh" loggin={false} />        {/*loggin={true}  isa yad rakhna kese use hota hai imp hai */}


       </div>
  )
}

export default  Home