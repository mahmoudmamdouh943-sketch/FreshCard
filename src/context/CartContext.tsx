"use client";

import { getUserCart } from "@/CartAction/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

// 1️⃣ نعمل type للـ Context
interface CartContextType {
  numberOfItems: number;
  setNumberOfItems: React.Dispatch<React.SetStateAction<number>>;
}

// 2️⃣ نعمل createContext مع default value
export const CartContext = createContext<CartContextType>({
  numberOfItems: 0,
  setNumberOfItems: () => {},
});

// 3️⃣ نعمل type للـ Provider props
interface CartContextProviderProps {
  children: ReactNode;
}

export function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfItems, setNumberOfItems] = useState<number>(0);

  async function getLoggedUserCart() {
    try {
      const res = await getUserCart();

      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: any) => {
          sum += product.count;
        });

        setNumberOfItems(sum);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getLoggedUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItems, setNumberOfItems }}>
      {children}
    </CartContext.Provider>
  );
}