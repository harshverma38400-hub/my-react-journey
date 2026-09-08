import React from "react";
import { Navigate } from "react-router-dom";

export default function UseAuth<P>(Component: React.ComponentType<P>) {
    
  return function Enhance(props: P) {

    const isLoggedIn = localStorage.getItem("loginn") === "true"

    if (!isLoggedIn) {
      return <Navigate to="/login" replace />
    }

    return <Component {...props} />

  };
}