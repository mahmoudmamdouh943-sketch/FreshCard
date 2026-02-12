import { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { email, string } from "zod"
import { jwtDecode } from "jwt-decode";

export let authOptions: NextAuthOptions = {

    pages: {
        signIn: "/Login"
    },

    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                email: {},
                password: {}
            },
            authorize: async (Credentials) => {
                let response = await fetch(`${process.env.API}auth/signin`, {
                    method: "POST",
                    body: JSON.stringify({
                        email: Credentials?.email,
                        password: Credentials?.password
                    }),
                    headers: {
                        "Content-Type": "application/json"
                    }

                })

                let payload = await response.json()
                console.log(payload);

                if (payload.message == "success") {

                    let decode: { id: string } = jwtDecode(payload.token)
                    // return payload.user
                    return {
                        id: decode.id,
                        user: payload.user,
                        token: payload.token
                    }
                } else {
                    throw new Error("invalid email or password")
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {

            if (user) {
                token.user = user.user
                token.token = user.token
            }

            return token
        },

        async session({ session, token }) {

            session.user = token.user

            return session
        },

    }
}