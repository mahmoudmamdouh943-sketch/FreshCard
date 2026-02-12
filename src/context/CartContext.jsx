"use client";

import { getUserCart } from "@/CartAction/getUserCart.action";
import { createContext, useEffect, useState } from "react";


export let CartContext = createContext()


export function CartContextProvider({ children }) {
    let [numberOfitms, setNumberOfItems] = useState(0)

    let [count, setCount] = useState(20)

    async function getLoggedUserCart() {
        try {
            let res = await getUserCart()
            if (res.status == "success") {
                let sum = 0
                res.data.products.forEach((product) => {
                    sum += product.count
                    setNumberOfItems(sum)
                })
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getLoggedUserCart()
    }, [])

    return <CartContext.Provider value={{ numberOfitms, setNumberOfItems }}>

        {children}

    </CartContext.Provider>
}