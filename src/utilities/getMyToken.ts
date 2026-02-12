"use server";

import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
    let decodetoken = (await cookies()).get("next-auth.session-token")?.value

    let token = await decode({ token: decodetoken, secret: process.env.AUTH_SECRET! })

    return token?.token
}