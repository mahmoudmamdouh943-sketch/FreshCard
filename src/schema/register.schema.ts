import z, { email } from "zod"

export const registerSchema = z.object({
    name : z.string().nonempty("This field can't be empty").min(2 , "min length is 2 characters").max(15 , "max characters is 15"),
    email : z.email().nonempty("This field can't be empty"),
    password : z.string().min(6 , "At least 6 characters").nonempty("This field can't be empty"),
    rePassword : z.string().nonempty("This field can't be empty"),
    phone : z.string().regex(/^01[0125][0-9]{8}$/ , "Must be egyption number"),
}).refine((obj)=>{
    return  obj.password===obj.rePassword
} , {
    error : "password and repassword must be matched",
    path : ["rePassword"]
}
)
export type registerSchematype = z.infer<typeof registerSchema>
