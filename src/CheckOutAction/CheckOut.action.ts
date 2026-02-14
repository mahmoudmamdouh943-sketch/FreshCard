

"use server";

import { checkOutSchematype } from "@/schema/checkOut.schema";
import { getMyToken } from "@/utilities/getMyToken";

export async function ChechPayment(cartId: string, formValues: checkOutSchematype) {

    const token = await getMyToken()

    const  url = process.env.NEXTAUTH_URL

    if(!token) throw new Error("you must be logged in first")

        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,{
            method : "POST",
            headers :  { 
                token,

                "Content-Type" : "application/json",
        },
        body : JSON.stringify({
            shippingAddress : formValues
        })
    }) 

    const payload = await res.json()

    return payload
}