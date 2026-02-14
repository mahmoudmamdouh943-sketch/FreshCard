"use client";

import { getServerSession } from 'next-auth'
import React, { useContext, useEffect, useState } from 'react'
import { authOptions } from '../../../auth'
import { redirect } from 'next/navigation'
import { getUserCart } from '@/CartAction/getUserCart.action';
import { removeCartItem } from '@/CartAction/removeCartItem.action';
import { toast } from 'sonner';
import { updateCartItem } from '@/CartAction/updateCartItme.action';
import { Button } from '@/components/ui/button';
import { removeCart } from '@/CartAction/removeCart.action';
import { CartContext } from '@/context/CartContext';
import { ProductCartType } from '@/Typies/Cart.type';
import Link from 'next/link';


export default function Cart() {

  const [isLoading, setIsLoading] = useState(true)
  // let [disableFlag, setDisableFlag] = useState(false)
  // let [disableLoadingUpdate, setDisableLoadingUpdate] = useState(false)
  const [products, setProducts] = useState([])
  const [disableBtn, setDisableBtn] = useState(false)
  const [updateLoading, setUpdateLoading] = useState(false)
  const [currentId, setCurrentId] = useState('')
  const [cartId, setCartId] = useState("")

  const { numberOfItems, setNumberOfItems } = useContext(CartContext)!

  const [totalPrice, setTotalPrice] = useState(0)



  async function getUserCartProducts() {

    // setIsLoading(true)

    const res = await getUserCart()
    setCartId(res.cartId);
    if (res.status == "success") {
      setProducts(res.data.products)
      setTotalPrice(res.data.totalCartPrice)
      setIsLoading(false)
    } else {
      setIsLoading(false)
    }
  }

  async function removeProductFromCart(id: string) {

    setDisableBtn(true)

    const res = await removeCartItem(id)
    console.log(res);

    try {
      if (res.status == "success") {

        toast.success("product is removed successfully", {
          duration: 2000,
          position: "top-center"
        })
        setDisableBtn(false)
        setProducts(res.data.products)
        getUserCartProducts()

        let sum = 0
        res.data.products.forEach((product: ProductCartType) => {
          sum += product.count
        })

        setNumberOfItems(sum);

      } else {
        toast.error("product can't to be remove now", {
          duration: 2000,
          position: "top-center"
        })
        setDisableBtn(false)
      }
    } catch (error) {

    }
  }

  async function updateCartProduct(id: string, count: string, sign: string) {
    // setDisableLoadingUpdate(true)
    setCurrentId(id)
    setUpdateLoading(true)
    setDisableBtn(true)
    const res = await updateCartItem(id, count)
    console.log(res);

    if (res.status == "success") {
      toast.success("product Qtn updated", {
        duration: 2000,
        position: "top-center"
      })
      setDisableBtn(false)
      // setDisableLoadingUpdate(false)
      setUpdateLoading(false)
      setProducts(res.data.products)
      getUserCartProducts()


      if (sign == "+") {
        setNumberOfItems(numberOfItems + 1)
      } else if (sign == "-") {
        setNumberOfItems(numberOfItems - 1)
      }

    } else {
      toast.error("product Qtn can't be updated", {
        duration: 2000,
        position: "top-center"
      })
      setDisableBtn(false)
      setUpdateLoading(false)
      // setDisableLoadingUpdate(false)
    }
  }

  async function removeUserCart() {
    const res = await removeCart()
    console.log(res);
    if (res.message == "success") {
      setProducts([])
    }
  }

  useEffect(() => {
    getUserCartProducts()
  }, [])



  return <>


    {isLoading ? <h1 className='py-20 text-2x1 text-emerald-500 font-bold text-center'>loading....</h1> : products.length > 0 ?
      <div className='w-3/4 mx-auto my-5 pt-10'>
        <Button onClick={() => removeUserCart()} className='bg-emerald-500 text-white my-6 block ms-auto cursor-pointer'>Clear cart</Button>
        <h2 className='text-2xl bg-emerald-600 text-white py-2 text-center font-bold'>Total Price : {totalPrice}</h2>
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
              <tr>
                <th scope="col" className="px-16 py-3">
                  <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Product
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Qty
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((product: ProductCartType) => {
                return <tr key={product.product._id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                  <td className="p-4">
                    <img src={product.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="Apple Watch" />
                  </td>
                  <td className="px-6 py-4 font-semibold text-heading">
                    {product.product.title}
                  </td>
                  <td className="px-6 py-4">
                    <form className="max-w-xs mx-auto">
                      <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
                      <div className="relative flex items-center">
                        <button disabled={disableBtn} onClick={() => updateCartProduct(product.product.id, `${product.count - 1}`, "-")} type="button" id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="disabled:bg-gray-400 flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 cursor-pointer">
                          <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14" /></svg>
                        </button>

                        {currentId == product.product.id ? updateLoading ? <i className='fas fa-spinner fa-spin'></i> : <span className='mx-2'>{product.count}</span> : <span className='mx-2'>{product.count}</span>}

                        <button disabled={disableBtn} onClick={() => updateCartProduct(product.product.id, `${product.count + 1}`, "+")} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="disabled:bg-gray-400 flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 cursor-pointer">
                          <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-7 7V5" /></svg>
                        </button>
                      </div>
                    </form>
                  </td>
                  <td className="px-6 py-4 font-semibold text-heading">
                    {product.price * product.count} EGP
                  </td>
                  <td className="px-6 py-4">
                    <button disabled={disableBtn} className="disabled:bg-red-300 text-white font-medium bg-red-600 text-white p-2 rounded-3xl cursor-pointer" onClick={() => removeProductFromCart(product.product.id)}>Remove</button>
                  </td>
                </tr>
              })}


            </tbody>
          </table>
        </div>
        <div className='flex justify-between'>
          <Button className='text-white bg-emerald-500 my-6 block cursor-pointer'>
            <Link href="/allOrders">Checkout For Cash</Link>
          </Button>
          <Button className='text-white bg-emerald-500 my-6 block ms-auto cursor-pointer'>
            <Link href={`/checkOut/${cartId}`}>Checkout For Pay Visa</Link>
          </Button>
        </div>


      </div > : <h1 className='py-20 text-2x1 text-emerald-500 font-bold text-center'>No products in your cart</h1>
    }



  </>
}
