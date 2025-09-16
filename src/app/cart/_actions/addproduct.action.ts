'use server'
import { getTokenAuth } from "@/utilities/getTokenAuth"



export async function addproduct(productId: string) {
    
    const token =await getTokenAuth()
    
    if(!token){

        throw new Error('Unauthorized!, please Login first')
    }
    
    const res = await fetch(`${process.env.API}/cart`, {
        cache: 'no-store',
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
             token:token,

        },
        body: JSON.stringify({ productId })
    })
   if (!res.ok) {
    const error = await res.json()
    throw new Error(error?.message || "Failed to add product")
  }


    const payload = await res.json()
    
    return payload
    
}