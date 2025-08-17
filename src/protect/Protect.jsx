import { Navigate } from "react-router-dom"

export default function Protect({children}) {
if(localStorage.getItem('login')){
    return children
}else 
   return <Navigate to={'/'}></Navigate>
}
