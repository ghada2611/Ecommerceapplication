import getsingleproduct from '@/apis/singleproduct.api'
import { productinterface } from '@/interfaces/poduct.interface'
import Image from 'next/image'
import React from 'react'
import ProductitemBtn from '../_component/ProductitemBtn'
import Productitem from '../_component/Productitem'
import getProductInCat from '@/apis/getProductInCategory.api'

export default async function page({ params }: { params:Promise< { id: string }> }) {
    const { id } =await params
    
    const data = await getsingleproduct(id[0]) as productinterface
    const catProducts:productinterface[] = await getProductInCat(id[1])
    if(!data||!catProducts){
        return <div>Product not found</div>
    }
    
    return (<>
        <div className='flex flex-wrap items-center p-10'>
            <div className='w-full md:w-1/3'>
                <Image alt='' src={data.imageCover} width={300} height={300} className='object-cover w-full' />

            </div>
            <div className='w-full md:w-2/3 p-5' >
                <h3>{data.title}</h3>
                <p className='text-gray-400 my-3'>{data.description}</p>
                <p>{data.category.name}</p>
                <div className='flex justify-between my-5 items-center'>
                    <span>{data.price}EGP</span>
                    <span>{data.ratingsAverage} <i className='fa-solid fa-star text-rating'></i></span>
                </div>
<ProductitemBtn id={data._id}></ProductitemBtn>
            </div>
        </div>
         <h2 className='my-5'>Related Products</h2>
           <div className='flex flex-wrap'>
               {catProducts.map((prod:productinterface)=><Productitem key={prod.id} prod={prod} ></Productitem>)}
             </div>
             </>
    )
}
