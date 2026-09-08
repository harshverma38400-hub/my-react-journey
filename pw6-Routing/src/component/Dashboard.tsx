import { Link, Navigate, Outlet, useNavigate } from "react-router-dom"


function Dashboard() {
  const  navigate=useNavigate();

  return (
   
    <div>
      <h1>DASHBOARD</h1>

      <button onClick={()=>navigate(-1)}>prev</button>    {/* aga ak step back ya ak step forword jana k liya use bhi hota hai(ak path back ya ak path aga ) or code run krr k bhi dekh liya */}
      <br />
      <button onClick={()=>navigate(+1)}>next</button>
      
      <div>
        <Link to="profile">check profile</Link>|
        <Link to="setting">check ur setting</Link>

        <Outlet/> {/*Outlet decides WHERE a nested component should render. */}
        </div>
    </div>
   
  )
}

export default Dashboard