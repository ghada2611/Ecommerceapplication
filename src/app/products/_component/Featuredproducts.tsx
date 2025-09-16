import getproducts from '@/apis/products.api'
import { productinterface } from '@/interfaces/poduct.interface'
import React from 'react'
import Productitem from './Productitem'

export default async function Featuredproducts() {

    const data:productinterface[] = await getproducts()


  return (
    <div className='flex flex-wrap'>
      {data.map((prod:productinterface)=><Productitem key={prod.id} prod={prod} ></Productitem>)}
    </div>
  )
}
