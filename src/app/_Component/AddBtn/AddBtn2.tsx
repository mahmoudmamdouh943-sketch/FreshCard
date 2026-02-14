"use client";
import { addToCart } from '@/CartAction/addToCart.Action';
import { Button } from '@/components/ui/button'
import { CartContext } from '@/context/CartContext';
import React, { useContext } from 'react'
import { toast } from 'sonner';

export default function AddBtn({ id }: { id: string }) {

    const {numberOfItems, setNumberOfItems} = useContext(CartContext)!

    async function addProductToCart(id: string) {
        const res = await addToCart(id)
        console.log(res);

        try {
            if (res.status == "success") {
                toast.success(res.message, {
                    duration: 2000,
                    position: "top-center"
                })
                setNumberOfItems(numberOfItems +1)
            } else {
                toast.error("you can't add product to cart now", {
                    duration: 2000,
                    position: "top-center"
                })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div>
            <Button onClick={() => addProductToCart(id)} className='bg-emerald-400 text-white hover:bg-emerald-800 w-full '>
                <i className="fa-solid fa-heart"></i>
            </Button>
        </div>
    )
}
