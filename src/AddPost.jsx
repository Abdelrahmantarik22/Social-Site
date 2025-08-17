import { useMutation, useQueryClient } from "@tanstack/react-query";
import  { useState } from "react";
import createPost from "./APIs/createPost";

export default function AddPost() {
  const queryClient=useQueryClient()
const {mutate }=useMutation({mutationFn:createPost,mutationKey:['addPost'],
  onSuccess:()=>{
        queryClient.invalidateQueries(['post'])
 }
})

const [Body , setBody]=useState('')
const [postText , setPostText]=useState('')
const [showImg,setShowImg]=useState('')
const [imgUrl,setImgUrl]=useState('')//To Back End

function handleChange(e){
const file =e.target.files[0];

if(file){
setImgUrl(file)
setShowImg(URL.createObjectURL(file))//to make image src
}

}

function handleAddData(e){
e.preventDefault()
const formdata= new FormData()
if(Body){
    formdata.append('body',Body)
}
if(imgUrl){
    formdata.append('image',imgUrl)
}
mutate(formdata)
clr()
}
function clr() {
    setBody('')
    setPostText('')
    setShowImg('')
}


  return (
    <>
      <form  onSubmit={handleAddData}>
        <div className="heading text-center rounded-lg font-bold text-2xl m-5 text-dark1 dark:text-light1 ">
          Add Post
        </div>
        <style
          dangerouslySetInnerHTML={{
            __html: "\n  body {background:white !important;}\n",
          }}
        />
        <div className="editor mx-auto w-10/12 flex flex-col rounded-lg text-dark1 dark:text-light1 shadow-md shadow-dark1 dark:shadow-light1 p-4 md:max-w-2xl">
<div className="flex gap-3 items-center p-3">
            {showImg &&<img className="size-32" src={showImg} alt="Post Photo" />}
<p>{postText}</p>
</div>

          <input
            id="file"
            onChange={handleChange}
            className="title hidden bg-gray-100 border border-gray-300 p-2 mb-4 outline-none"
            spellCheck="false"
            placeholder="Title"
            type="file"
          />
          <textarea
          value={Body}
          onChange={(e)=>{setPostText(e.target.value)
            setBody(e.target.value)
        }}


        className="description bg-gray-100 dark:bg-[#1e2939] sec p-3 h-60 border border-gray-300 outline-none"
            spellCheck="false"
            placeholder="Describe everything about this post here"
          />
    
          {/* buttons */}
          <div className="buttons flex justify-between my-4">
              <label htmlFor="file">
              {" "}
              <svg
                className="mr-2 cursor-pointer hover:text-gray-700 border rounded-full p-1 h-7"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            </label>
            
            <button className="btn border rounded-xl  p-1 px-4 font-semibold cursor-pointer dark:text-dark1 text-light1 ml-2 bg-dark1 dark:bg-light1 ms-auto">
              Post
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
