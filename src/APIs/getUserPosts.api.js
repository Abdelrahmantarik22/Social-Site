import axios from "axios";

export async function getUserPosts({id}) {
  
  const {data} = await axios.get(`https://linked-posts.routemisr.com/users/${id}/posts`,{
headers:{
   token:localStorage.getItem('login') 
}

  })  
  return data
}