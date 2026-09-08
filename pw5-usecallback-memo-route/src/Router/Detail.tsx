import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import type { Users } from "../Types/Users"


function Detail(){
  const { id } = useParams();

  const [user, setusers] = useState<Users | null>(null);

  useEffect(() => {
    async function usersdata() {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const json = await response.json();

      setusers(json);
    }

    usersdata();
  }, []);

  return (
    <div>
      <h1>Detail found: {id}</h1>

      <h1>NAME: {user?.name}</h1>
      <h1>EMAIL: {user?.email}</h1>
      <h1>WEBSITE: {user?.website}</h1>
      <h1>PHONE: {user?.phone}</h1>

      <p>
        Address: {user?.address.street}, {user?.address.suite}
      </p>
      <p>
          Geo : {user?.address.geo.lat}
      </p>
    </div>
  );
}

  export default Detail