import * as z from "zod";

export  const regSchema=z.object({
name:z.string().nonempty("this field is required").min(2,"min length is 2 characters").max(15,"max length is 15 characters"),
email:z.string().nonempty("this field is required").email("not valid email"),
password:z.string().nonempty("this field is required").regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,'InValid Password'),
rePassword:z.string(),
dateOfBirth:z.coerce.string(),
gender:z.enum(['female','male'])
}).refine((data)=>
data.rePassword===data.password ,{
    path:['rePassword'],
    message:'Not the same'
}
)
