import axios from "axios";

export async function getPost(id) {
  const {data} = await axios.get(`https://linked-posts.routemisr.com/posts/${id}`,{
headers:{
   token:localStorage.getItem('login') 
}

  })  
  return data
}