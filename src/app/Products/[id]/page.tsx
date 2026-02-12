import { getProductsDetails } from '@/api/productsDetailes.api';
import AddBtn from '@/app/_Component/AddBtn/AddBtn';
import { Button } from '@/components/ui/button';
import { Product } from '@/Typies/Product.type';
import { get } from 'http';
import React from 'react'

export default async function ProductsDetails({ params }: { params: { id: string } }) {
    let { id } = await params
    console.log(id);


    let data = await getProductsDetails(id)

    console.log(data)


    return <>
        <div className='pt-15'>
            <div className="container mx-auto my-6 flex flex-col lg:flex-row lg:w-[80%]">

                {/* Image */}
                <div className="w-full lg:w-1/4 ">
                    <img
                        src={data.imageCover}
                        className="w-full object-cover"
                        alt=""
                    />
                </div>

                {/* Content */}
                <div className="w-full lg:w-3/4">
                    <div className="p-4">
                        <h2 className="text-2xl font-bold">{data.title}</h2>

                        <p className="text-gray-400 my-2">
                            {data.description}
                        </p>

                        <h3 className="text-xl text-emerald-400 font-semibold">
                            {data.category.name}
                        </h3>

                        <div className="w-full flex justify-between items-center py-4">
                            <span className="font-bold text-2xl">
                                {data.price} EGP
                            </span>

                            <span className="flex items-center gap-1">
                                <i className="fa fa-star text-yellow-400"></i>
                                {data.ratingsAverage}
                            </span>
                        </div>

                        <AddBtn id={id} />
                    </div>
                </div>

            </div>
        </div>


    </>
}   
