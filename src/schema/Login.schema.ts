import * as z from 'zod'

export const Loginschema = z.object({
    email: z.string().nonempty('this field is required').email('not valid email'),
    password: z.string().nonempty('this field is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'not valid password'),









})

export type LoginSchemaForm = z.infer<typeof Loginschema>