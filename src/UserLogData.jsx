import { useQuery } from '@tanstack/react-query';
import  { useState } from "react";
import { getLogUserData } from './APIs/getLogUserData.api';
import Loading from './Loading';
import ErrorPage from './error/ErrorPage';
import AddPost from './AddPost';
import UserPosts from './UserPosts';
import ChangePhoto from './component/ChangePhoto';
import { Helmet } from 'react-helmet';

export default function UserLogData() {
const {isLoading , data ,isError }=useQuery({queryKey:['logUserData'] ,queryFn:getLogUserData})

const [change,setChange]=useState(false)

  if(isLoading)
        return <Loading></Loading>

    if (isError) {
        return <ErrorPage></ErrorPage>
    }




  return (
 <>
  <Helmet>
      <title>User Post</title>
      <meta name="description" content="Welcome to the home page of My Website." />
    
    </Helmet>
    {change && ( <ChangePhoto logic={{data,setChange}}></ChangePhoto>  )}



   <div className='flex justify-center align-items-center my-3'>
    <div className='flex flex-col items-center  gap-3'>
<div className='rounded-full relative overflow-hidden hover:'>
<div onClick={()=>setChange(true)} className="layer rounded-full p-1 flex justify-center items-start cursor-pointer"> <i className="fa-solid fa-camera" style={{color: '#ffffff'}} /></div>
  <img className="size-24 rounded-full" src={data.user.photo} alt={`${data.user.name}+ photo`} />

</div>

        <h3 className='font-bold text-5xl text-dark1 dark:text-light1'>{data.user.name}</h3>
        <p className='font-light text-xl text-dark1 dark:text-light1'>{data.user.email}</p>
        <div className='flex justify-between gap-6'>
            <span className='text-dark1 dark:text-light1'>{data.user.dateOfBirth}</span>
            <span className='text-dark1 dark:text-light1'>{data.user.gender=='male'?<i className="fa-solid fa-person"></i>:<i className="fa-solid fa-person-dress"></i>}</span>
        </div>
    </div>
    </div>   
    <AddPost></AddPost>
    
    <UserPosts id={data.user._id}></UserPosts>
    
    
    </>
  )
}
