import Card from "./Card";
import Home from "./Home";



 function Userprofile() {

    const users = [
        {
          id: 1,
          name: "Rahul",
          address: "Delhi"
        },
        {
          id: 2,
          name: "Aman",
          address: "Mumbai"
        },
        {
          id: 3,
          name: "Priya",
          address: "Jaipur"
        }
      ];
  return (
    <div>
        {users.map((user)=>(
            <Card title={user.name} key={user.id}>
              <p> {user.address}</p>
            
              <button>submit</button>
          </Card>


        ))}
        
    </div>
  )
}

export default Userprofile