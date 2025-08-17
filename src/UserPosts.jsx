import {  useQuery } from '@tanstack/react-query';
import { getUserPosts } from './APIs/getUserPosts.api';
import Loading from './Loading';
import ErrorPage from './error/ErrorPage';
import { useState } from 'react';
import AddComment from './component/AddComment';
import PostSetting from './component/PostSetting';
import { Link } from 'react-router-dom';
import ShowComments from './component/ShowComments';


export default function UserPosts({id}) {

  

    const [Open ,setOpen]=useState(null)
      
    const {isLoading , data ,isError }=useQuery({queryKey:['myPosts',id], queryFn:()=>getUserPosts({id})})
    if(isLoading)
        return <Loading></Loading>

    if (isError) {
        return <ErrorPage></ErrorPage>
    }

 



  return (
  <>
   {data.posts&&data.posts.map((post)=>(
     
     <div key={post._id} className="w-full md:w-2xl px-4 my-4 py-6 bg-light1 dark:bg-dark1 rounded-lg shadow-md shadow-dark1 dark:shadow-light1 mx-auto">

          <Link to={`/posts/${post._id}`}>
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <img
            className="mx-4 w-10 h-10 object-cover rounded-full  sm:block "
            src={post.user.photo}
            alt="avatar"
            />
          <div className="flex flex-col">
            <p className="text-dark1 dark:text-light1 font-bold">{post.user.name}</p>
            <span className="font-light text-dark1 dark:text-light1">
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
            <div>

              <PostSetting sett={{post } }></PostSetting>
            </div>
      </div>




      
      <div className="mt-2">

        {post.image && (
          <img src={post.image} className="w-full h-100" alt="" />
        )}
        <p className="mt-2 text-dark1 dark:text-light1">{post.body}</p>
      </div>
        </Link>
      <div className="flex justify-between items-center mt-4 border-t-2  border-t-dark1 dark:border-t-light1 pt-3 text-dark1 dark:text-light1">
        <i className="fas fa-heart "></i>
        <div>
          {" "}
          <i className="fas fa-comment cursor-pointer" onClick={()=>{setOpen(Open===post._id?null:post._id)}}></i>{" "}
          <span>{post.comments.length}</span>
        </div>
        <i className="fas fa-share"></i>
      </div>

<AddComment id={post._id}></AddComment>

{Open===post._id&&post.comments[0] && post.comments.map((com ,di) =>( <ShowComments key={`${post._id}-${di}`} comments={com}></ShowComments> ))}


    </div>)


)}</>
)
}




















