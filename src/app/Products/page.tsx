import { log } from 'node:console'
import React from 'react'
import { getAllproducts } from '@/api/allProducts.api'
import SingleProducts from '../_Component/SingleProducts/SingleProducts'
import { Product } from '@/Typies/Product.type'


export default async function Products() {

  const data = await getAllproducts()

  return (
    <>
      <div className="container w-[80%] mx-auto mt-7 pt-15">

        <div className='flex flex-wrap'>

          {data?.map((prod : Product) => {

            return <SingleProducts product = {prod} key={prod.id}/>

          })}

        </div>
      </div>




    </>
  )
}
