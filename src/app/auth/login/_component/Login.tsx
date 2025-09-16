'use client'
import { Button } from '@/components/ui/button'
import { Form,FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loginschema, LoginSchemaForm } from '@/schema/Login.schema'
import { signIn } from 'next-auth/react'

export default function Login() {

    const form = useForm<LoginSchemaForm>({
        resolver: zodResolver(Loginschema),
        defaultValues:{
            email:'',
            password:''
        }

    })

    async function onSubmit(data: LoginSchemaForm) {
      const res =await signIn('credentials',{
        email:data.email,
        password:data.password,
        redirect:false,
        callbackUrl:'/'
      })

      if(res?.ok)
        window.location.href=res?.url||''
    else
        console.log(res?.error)

    }

    function handlegithubsignin(){
        signIn('github',{
            callbackUrl:'/'
        })
    }




    return (
        <>
            <h2 className='my-5'> Login now:</h2>
            <Form {...form}>
                <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onSubmit)}>
                   
                    <FormField
                        name='email'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>Email</FormLabel>
                                <FormControl>


                                    <Input type='email' {...field} />

                                </FormControl>
                                <FormMessage />


                            </FormItem>



                        )}
                    />
                    <FormField
                        name="password"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>password</FormLabel>
                                <FormControl>


                                    <Input type='password' autoComplete='off' {...field} />

                                </FormControl>
                                <FormMessage />


                            </FormItem>



                        )}
                    />
                    
                  
                    <Button className='bg-main text-white my-5 ml-auto block cursor-pointer'>Login</Button>
                </form>
            </Form>
            <div className='text-center'>
                <Button onClick={handlegithubsignin} className='w-2/3 mx-auto'>Login with GitHub <i className='fa-brands fa-github'></i></Button>
            </div>

        </>
    )
}
