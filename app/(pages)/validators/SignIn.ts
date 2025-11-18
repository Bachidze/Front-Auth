import * as Yup from "yup"


export const SignInSchema = Yup.object().shape({
    email:Yup.string().email().required("wrong email"),
    password:Yup.string().required("pass is required").min(6,"min 6 char").max(20,"max 20 char"),
})



export type SignInFormSchma = Yup.InferType<typeof SignInSchema>