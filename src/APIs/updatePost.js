import axios from "axios";

export default async function updatePost({id ,formData}){
    
const {data}=await axios.put(`https://linked-posts.routemisr.com/posts/${id}`,formData,{

headers:{token:localStorage.getItem('login'),
    'Content-Type':'multipart/form-data'
 }


})

return data

}