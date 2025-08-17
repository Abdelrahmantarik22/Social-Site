import axios from "axios";

export async function getLogUserData() {
  
  const {data} = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
headers:{
   token:localStorage.getItem('login') 
}

  })  
  return data
}