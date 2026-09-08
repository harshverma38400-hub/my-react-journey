import { Navigate, Outlet } from "react-router-dom"


 function ProtectedRoute() {

    const isAutherised = localStorage.getItem("isloggedin") ==="true"  // always (k ander likhna k bad hi ) bad m conditon check hogi

     if(!isAutherised){
        
        return <Navigate to="/login" replace/>
    
     }

     return <Outlet/>

 
}

export default ProtectedRoute
