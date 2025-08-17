import  { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./Context/login.context";
import { them } from "./Context/Theme.con";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faSun, faMoon} from "@fortawesome/free-solid-svg-icons";
import { useQuery } from "@tanstack/react-query";
import { getLogUserData } from "./APIs/getLogUserData.api";
import ErrorPage from "./error/ErrorPage";
import logo from "./assets/logo.jpg.png";
import Loading from "./Loading";




export default function Nav() {

    const { log ,setlog } = useContext(auth);
      
useEffect(()=>{
    if(localStorage.getItem('login')){
            setlog(localStorage.getItem('login') )
        }
},[setlog])

  const [open, setopen] = useState(true);
const navi=useNavigate()
const {moodToggle , mood}=useContext(them)
  
  const {isLoading , data ,isError }=useQuery({queryKey:['logUserData'] ,queryFn:getLogUserData , enabled:!!log})

  if(isLoading)
        return <Loading></Loading>

    if (isError) {
        return <ErrorPage></ErrorPage>
    }

  function toggle() {
    if (open) {
      setopen(false);
    } else {
      setopen(true);
    }
  }


  function logOut() {
    localStorage.removeItem('login')
navi('/')
setlog()
  }


  return (
    <nav className=" bg-light1 border-gray-200 dark:bg-dark1 shadow-xl  ">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
<div className="flex gap-2 items-center hoover">
                          <img src={logo} className="h-8 rounded-full shadow shadow-dark1 dark:shadow-light1" alt="Site Logo" />
                          <span className=" text-dark1 dark:text-light1 font-medium ">AT Social App</span>

  </div>        

<div className="flex gap-3  items-center">
            
            

        </div>               

        <button
          data-collapse-toggle="navbar-default"
          type="button"
          onClick={toggle}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
         <span className="cursor-pointer" onClick={moodToggle}>
                {mood==='light'?<FontAwesomeIcon icon= {faMoon}  />:<FontAwesomeIcon icon= {faSun} className="text-dark1 dark:text-light1" />}
            </span>
        <div
          className={`${open && "hidden"} w-full md:block md:w-auto flex items-center gap-1`}
          id="navbar-default"
        >
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border rounded-lg bg-light1 dark:bg-dark1 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 w-full  md:items-center">
            {log ? (
              <>
                
                <li className=" text-dark1 dark:text-light1 font-bold cursor-pointer ">
<Link to={`/userlogged/${data.user._id}`}>
                <div className="flex gap-3 flex-row  items-center justify-content-between hoover">
                  <img className="size-8 rounded-full shadow shadow-dark1 dark:shadow-light1" src={data.user.photo} alt={`${data.user.name}+ photo`} />
                  <h5 className="text-dark1 dark:text-light1 font-bold ">{data.user.name}</h5>
                </div></Link>

                </li>
                <li>
                  <Link
                    to="/home"
                    className="block py-2  text-dark1 dark:text-light1 font-bold  rounded-sm md:bg-transparent md:p-0 "
                  >
                    Home
                  </Link>
                </li>
                <li className=" text-dark1 dark:text-light1 font-bold cursor-pointer "onClick={logOut}>Log out</li>
              
              </>
            ) : (
              <>
                <li>
                  <Link
                    to="/"
                    className="block py-2 px-3 text-dark1 dark:text-light1 font-bold rounded-sm md:bg-transparent md:p-0 "
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="block py-2 px-3  text-dark1 dark:text-light1 font-bold  rounded-sm md:bg-transparent md:p-0 "
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
            
          </ul>
          </div>
          
      </div>
    </nav>
  );
}
