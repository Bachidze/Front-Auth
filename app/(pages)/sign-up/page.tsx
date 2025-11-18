"use client"
import { yupResolver } from '@hookform/resolvers/yup'
import React, { useState } from 'react'
import { SignUpSchema } from '../validators/SignUp'
import { useForm } from 'react-hook-form'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'

export default function SignUp() {
    const {register,handleSubmit,formState:{errors}} = useForm({
        resolver:yupResolver(SignUpSchema)
    })
    const [error,setError] =useState("")
    const router  = useRouter()

    async function onSubmit(data:any) {
        try {
            setError("")
            const res = await axios.post("http://localhost:3030/auth/sign-up",data)
            if(res.status === 200){
                router.push("/sign-in")
            }
        } catch (error) {
            console.log("error")
        }
    }

  return (
    <div className='flex items-center justify-center h-screen text-white'>
        <form onSubmit={handleSubmit(onSubmit)} className='h-auto w-[400px] bg-black p-4 rounded-2xl flex flex-col gap-4'>
            <input type="text" className='border roudned-xl pl-4 text-white' placeholder='fullname' {...register("fullName")} />
            <p className='text-[red]'>{errors.fullName?.message}</p>
            <input type="email" className='border roudned-xl pl-4 text-white' placeholder="email" {...register("email")} />
             <p className='text-[red]'>{errors.email?.message}</p>
            <input type="password" className='border roudned-xl pl-4 text-white' placeholder='password' {...register("password")} />
             <p className='text-[red]'>{errors.password?.message}</p>
             <button className='w-full bg-red-400'>signup</button>
             <p className='text-[red]'>{error}</p>
             <div>
                <span className='text-white'>have youa already ?</span>
                <Link  className='text-[blue]' href={"/sign-in"}>Sign in</Link>
             </div>
        </form>
    </div>
  )
}
