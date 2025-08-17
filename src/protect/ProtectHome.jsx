import { Navigate } from "react-router-dom"


export default function ProtectHome({children}) {
if(!localStorage.getItem('login')){
    return children
}else 
   return <Navigate to={'/home'}></Navigate>

}
