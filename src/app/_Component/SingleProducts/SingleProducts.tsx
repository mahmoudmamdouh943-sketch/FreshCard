import React from 'react'

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { Product } from '@/Typies/Product.type'
// import { HeartButton } from '../HeartButton/HeartButton'
import AddBtn from '../AddBtn/AddBtn'



export default function SingleProducts({ product }: { product: Product }) {
    return <>

        <div className='w-1/2 md:w-1/2 lg:w-1/5 p-2' key={product.id}>
            <Card className='relative p-2 border-0 transition-all duration-300 ease-out transform hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,180,0.3)]'>

                {/* Heart Icon */}
                {/* <div className="absolute top-3 right-3 z-20">
                    <HeartButton productId={product.id} />
                </div> */}

                <Link href={`/Products/${product.id}`}>
                    <CardHeader>
                        <CardTitle>
                            <img src={product.imageCover} alt="" />
                        </CardTitle>

                        <CardDescription className='text-emerald-600 font-semibold'>
                            {product.category.name}
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <p className='font-bold text-l line-clamp-1'>
                            {product.title}
                        </p>
                    </CardContent>

                    <CardFooter>
                        <div className='w-full flex justify-between items-center'>
                            <span>{product.price} EGP</span>
                            <span>
                                <i className='fa fa-star text-yellow-400'></i>
                                {product.ratingsAverage}
                            </span>
                        </div>
                    </CardFooter>
                </Link>

                <AddBtn id={product.id} />
            </Card>
        </div>
    </>
}
