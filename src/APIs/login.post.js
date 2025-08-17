import axios from "axios";
const BaseUrl='https://linked-posts.routemisr.com/'
export async function logApi(formData) {
  
    const { data } =await axios.post(BaseUrl +'users/signin' , formData) 
  return data 

}