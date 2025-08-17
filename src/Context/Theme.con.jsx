import { createContext, useEffect, useState } from "react";

export const them=createContext()

export default function ThemeContextProvider({children}) {
    const [mood,setmood]=useState('light')

    function moodToggle(){
        if(mood==="light"){
            setmood('dark') 
            localStorage.setItem('moodd','dark') 
        }
        else{
            
            setmood('light')
            localStorage.setItem('moodd','light') 
        }

        
    }
    
    useEffect(()=>{
        if(localStorage.getItem('moodd')==='dark'){
          setmood('dark')

      }
        
},[])

return(
    <them.Provider value={{moodToggle,mood}}>
        {children}
    </them.Provider>
)

}