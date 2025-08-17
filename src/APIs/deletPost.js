import axios from "axios";

export async function deletPost(id) {
  
  const {data} = await axios.delete(`https://linked-posts.routemisr.com/posts/${id}`,{
headers:{
   token:localStorage.getItem('login') 
}

  })  
  return data
}