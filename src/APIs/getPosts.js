import axios from "axios";

export async function getPosts() {
  const {data} = await axios.get('https://linked-posts.routemisr.com/posts?limit=50',{
headers:{
   token:localStorage.getItem('login') 
}

  })  
  return data
}