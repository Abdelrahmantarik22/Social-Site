import axios from "axios";

export default async function changephot(formData){
const {data}=await axios.put('https://linked-posts.routemisr.com/users/upload-photo',formData,{

headers:{token:localStorage.getItem('login'),
    'Content-Type':'multipart/form-data'
 }


})

return data

}