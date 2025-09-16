'use server'
import { getTokenAuth } from "@/utilities/getTokenAuth"

type shippingAddressType={
    "details": string,
        "phone": string,
        "city": string
}

export async function CheckoutOnline(cartId:string,url=process.env.NEXTAUTH_URL,shippingAddress:shippingAddressType){
      const token =await getTokenAuth()
        
        if(!token){
    
            throw new Error('Unauthorized!, please Login first')
        }

        const res = await fetch(`${process.env.API}/orders/checkout-session/${cartId}?url=${url}`,
            {
                method:'POST',
                body:JSON.stringify({
                    shippingAddress
                }),
                headers:{
                    token,
                    'Content-type':'application/json'
                }
            }
        )

       const data = await res.json()
       
       return data

}