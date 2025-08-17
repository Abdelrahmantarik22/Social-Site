import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react'
import { createComm } from '../APIs/createCom';
import ErrorMsg from '../error/error';

export default function AddComment({id}) {
    const queryClient = useQueryClient();

    const {isPending ,isError ,error  ,mutate} =useMutation({mutationFn :createComm
      ,onSuccess:()=>{
        queryClient.invalidateQueries({queryKey:["post"]})}
    })




const[comm,setComm]=useState('')

function postCommnt (){

mutate({content:comm ,post:id})
setComm('')
}




  return (
    <>
    {isPending&&<p>Loading.....</p>}
    <div className='mt-3'>
      <div className="flex items-center px-3 py-2 rounded-lg dark:bg-dark1 bg-light1">
     
        <textarea value={comm} onChange={(e)=>setComm(e.target.value)}  rows={1} className="block mx-4 p-2.5 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Your message..."  />
        <button onClick={postCommnt} className="inline-flex justify-center p-2 text-dark1 dark:text-light1 rounded-full cursor-pointer hover:bg-[#02343f74]  dark:hover:bg-[#f0edcc61]">
          <svg className="w-5 h-5 rotate-90 rtl:-rotate-90" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 20">
            <path d="m17.914 18.594-8-18a1 1 0 0 0-1.828 0l-8 18a1 1 0 0 0 1.157 1.376L8 18.281V9a1 1 0 0 1 2 0v9.281l6.758 1.689a1 1 0 0 0 1.156-1.376Z" />
          </svg>
          <span className="sr-only">Send message</span>
        </button>
      </div>
    </div>
    
{isError&&<ErrorMsg error={error.response?.data?.error}></ErrorMsg>}
    </>
  )
}
