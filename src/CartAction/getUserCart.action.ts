"use server";

import { getMyToken } from "@/utilities/getMyToken";


export async function getUserCart() {


    let token = await getMyToken()

    if (!token) throw new Error("You must logged error")

    let res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        method: "GET",
        headers: {
            token,
            "Content-Type": "application/json"
        }
    })

    let payload = await res.json()

    return payload
}