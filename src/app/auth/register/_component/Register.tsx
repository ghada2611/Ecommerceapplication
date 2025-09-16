'use client'
import { Button } from '@/components/ui/button'
import { Form,FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerschema, registerSchemaForm } from '@/schema/register.schema'

export default function Register() {

    const form = useForm<registerSchemaForm>({
        resolver: zodResolver(registerschema),
        defaultValues:{
            name:'',
            email:'',
            password:'',
            repassword:'',
            phone:''
        }

    })

    function onSubmit(data: registerSchemaForm) {
        console.log(data);

    }
//     async function onSubmit(data: registerSchemaForm) {
//     try {
//         const response = await fetch("/api/auth/register", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             body: JSON.stringify(data),
//         });

//         if (!response.ok) {
//             const errorData = await response.json();
//             console.error("Registration failed:", errorData);
//             return;
//         }

//         const result = await response.json();
//         console.log("Registration successful:", result);
//         alert("Registration successful!");
//     } catch (error) {
//         console.error("An unexpected error occurred:", error);
//     }
// }

    return (
        <>
            <h2 className='my-5'> Register now:</h2>
            <Form {...form}>
                <form className='w-2/3 mx-auto' onSubmit={form.handleSubmit(onSubmit)}>
                    <FormField
                        name='name'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>name</FormLabel>
                                <FormControl>

                                    <div>
                                        <Input {...field} />
                                        <p>{field.value}</p>
                                    </div>
                                </FormControl>
                                <FormMessage />


                            </FormItem>



                        )}
                    />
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
                    <FormField
                        name="repassword"
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>repassword</FormLabel>
                                <FormControl>


                                    <Input type='password' autoComplete='off' {...field} />

                                </FormControl>
                                <FormMessage />


                            </FormItem>



                        )}
                    />
                    <FormField
                        name='phone'
                        control={form.control}
                        render={({ field }) => (
                            <FormItem className='my-5'>
                                <FormLabel>Phone</FormLabel>
                                <FormControl>


                                    <Input type='phone'  {...field} />

                                </FormControl>
                                <FormMessage />


                            </FormItem>



                        )}
                    />
                    <Button className='bg-main text-white my-5 ml-auto block cursor-pointer'>Register</Button>
                </form>
            </Form>

        </>
    )
}
