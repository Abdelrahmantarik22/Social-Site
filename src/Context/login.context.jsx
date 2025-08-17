import { createContext, useState } from "react";

 export const auth =createContext()
export default function AuthContextProvider ({children}) {

const [log , setlog]=useState()

return  (
<auth.Provider value={{log , setlog}}>
    {children}
    </auth.Provider>
    )


}