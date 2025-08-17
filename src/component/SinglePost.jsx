import {  useQuery } from "@tanstack/react-query";
import  { useState } from "react";
import {  useParams } from "react-router-dom";
import { getPost } from "../APIs/getpost";
import Loading from "../Loading";
import ErrorMsg from "../error/error";
import AddComment from "./AddComment";
import ShowComments from "./ShowComments";
import { Helmet } from "react-helmet";
export default function SinglePost() {
  const { id } = useParams();
    const [Open ,setOpen]=useState(false)

  
        
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["post", { id }],
    queryFn: () => getPost(id),
  });
  if (isLoading) return <Loading></Loading>;
  if (isError) return <ErrorMsg error={error}></ErrorMsg>;


 
    

  

  return (
    <> 
    <Helmet>
      <title>Single Post</title>
      <meta name="description" content="Welcome to the Single Post page of My Website." />
    
    </Helmet>
    <div className="w-full md:w-2xl px-4 my-4 py-6  bg-light1 dark:bg-dark1  shadow-dark1 dark:shadow-light1 rounded-lg shadow-md mx-auto">
     
     
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <img
            className="mx-4 w-10 h-10 object-cover rounded-full sm:block"
            src={data.post.user.photo}
            alt="avatar"
          />
          <div className="flex flex-col">
            <p className="text-dark1 dark:text-light1 font-bold">{data.post.user.name}</p>
            <span className="font-light text-dark1 dark:text-light1">
              {new Date(data.post.createdAt).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2">
        {data.post.image && (
          <img src={data.post.image} className="w-full h-100  shadow-dark1 dark:shadow-light1" alt="" />
        )}
        <p className="mt-2 text-dark1 dark:text-light1">{data.post.body}</p>
      </div>
      <div className="flex justify-between items-center mt-4 border-t-2  border-t-dark1 dark:border-t-light1 pt-3 text-dark1 dark:text-light1">
        <i className="fas fa-heart "></i>
        <div>
          {" "}
          <i className="fas fa-comment cursor-pointer" onClick={()=>{setOpen(!Open)}}></i>{" "}
          <span>{data.post.comments.length}</span>
        </div>
        <i className="fas fa-share"></i>
      </div>
     

   <AddComment id={data.post._id}></AddComment>
   

{Open&&data.post.comments[0] && data.post.comments.map((com,di) => (<ShowComments key={`${data.post._id}-${di}`} comments={com}></ShowComments>) )}


    </div>
        </>
  );
}
