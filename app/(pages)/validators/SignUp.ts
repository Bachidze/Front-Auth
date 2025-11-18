import * as Yup from "yup"


export const SignUpSchema = Yup.object().shape({
    fullName:Yup.string().required("full anme is required"),
    email:Yup.string().email("wrong email").required("wrong email"),
    password:Yup.string().required("pass is required").min(6,"min 6 char").max(20,"max 20 char"),
})



export type SignUpFormSchma = Yup.InferType<typeof SignUpSchema>