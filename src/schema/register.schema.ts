import * as z from 'zod'

export const registerschema = z.object({
    name: z.string().nonempty('this field is required').min(2, 'min 2 char').max(10, 'max 10 char'),
    email: z.string().nonempty('this field is required').email('not valid email'),
    password: z.string().nonempty('this field is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'not valid password'),
    repassword: z.string().nonempty('this field is required'),
    phone: z.string().nonempty('this field is required').regex(/^(002)?(01)[0-25]\d{8}$/)









}).refine((data) => data.password === data.repassword, {
    path: ['repassword'],
    message: 'nat match'
})

export type registerSchemaForm = z.infer<typeof registerschema>