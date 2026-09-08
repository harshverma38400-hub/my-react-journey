// api sa useeffect k use or usestate k use krr k data kese le

// interface use{
//     id : string,
//     name: string
// }
import { useEffect, useState } from "react";

function Userlist() {
  const [users, setUsers] = useState([]);

  

  useEffect(() => {
    async function userdata() {
      try {
        const rep = await fetch("https://jsonplaceholder.typicode.com/users");
        const info = await rep.json();
        console.log(info);
        
        setUsers(info);
      } catch (error) {
        console.log(error);
      }
    }

    userdata();
  }, []);

  return (
    <div>
      {users.map((u) => (
        <div key={u.id}>
          <h2>{u.name}</h2>
          <h2>{u.email}</h2>
        </div>
      ))}
    </div>
  );
}

export default Userlist