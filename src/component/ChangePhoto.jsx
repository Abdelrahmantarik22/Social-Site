import { useMutation } from '@tanstack/react-query'
import React, { useState } from 'react'
import changephot from '../APIs/changePhoto'

export default function ChangePhoto({logic}) {
  const {data,setChange}=logic
  
  const {mutate}=useMutation({mutationFn:changephot})

const [imgUrl,setImgUrl]=useState('')

  function handleChange(e){
const file =e.target.files[0];
if(file){
setImgUrl(file)
}

}
function acceptChange() {
  const formdata= new FormData()
if(imgUrl){
    formdata.append('photo',imgUrl)
}
mutate(formdata)
setChange(false)
}

const previewUrl = imgUrl ? URL.createObjectURL(imgUrl) : data.user.photo;

  return (
    <>
       <div className="z-40 absolute inset-y-0 inset-x-0 bg-gray-100 border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div className="flex justify-end px-4 pt-4">
      <button
        onClick={() => {setChange(false)
          setImgUrl('')
        }}
        className="inline-block cursor-pointer text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-1.5"
        type="button"
      >
        <i className="fa-solid fa-xmark" />
      </button>
    </div>
    <div className="flex flex-col items-center pb-10">
      <div className="flex flex-col items-center pb-10 gap-4">
        <input onChange={handleChange} type="file" className="hidden" id="photo" />
        <img
          className="w-24 h-24 mb-3 rounded-full shadow-lg"
          src={previewUrl}
          alt=""
        />
        <h5 className="mb-1 text-xl font-medium text-gray-900 dark:text-white">
          {data.user.name}
        </h5>
        <label htmlFor="photo" className='font-medium cursor-pointer'>Upload Photo <i className="fa-solid fa-link"></i></label>
        <div className="flex mt-4 md:mt-6">
          <button onClick={acceptChange} className="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
            Change
          </button>
          <button
           onClick={() => {setChange(false)
          setImgUrl('')
        }}
            className="py-2 px-4 ms-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
    </>
  )
}
