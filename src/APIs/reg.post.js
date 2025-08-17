import axios from "axios";
const BaseUrl='https://linked-posts.routemisr.com/'
export async function registerApi(formData) {
    try {
    const { data } =await axios.post(BaseUrl +'users/signup' , formData) 
  return data 
  } catch (error) {
    return error
  }
}