import axios from "axios";

export default async function createPost(formData){
const {data}=await axios.post('https://linked-posts.routemisr.com/posts',formData,{

headers:{token:localStorage.getItem('login'),
    'Content-Type':'multipart/form-data'
 }


})

return data

}