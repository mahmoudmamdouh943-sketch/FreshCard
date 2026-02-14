"use client";
import { useContext, useState } from "react";
import { LogOut } from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link'
import React from 'react'
import { CartContext } from "@/context/CartContext";

Link

export default function Navbar() {

    const { numberOfItems, setNumberOfItems } = useContext(CartContext)!


    const { data: session, status } = useSession()

    // console.log(session);
    // console.log(status);

    function LogOut() {
        signOut({
            callbackUrl: "/Login"
        })
    }



    const [open, setOpen] = useState(false);

    return (
        <>

            <nav className="bg-emerald-600 text-white fixed top-0 right-0 left-0 z-999">
                <div className="container w-full lg:w-[80%] mx-auto p-2 flex items-center">

                    {/* Logo + Left Menu */}
                    <div className="flex items-center gap-8">

                        {/* Logo */}
                        <div className="text-xl lg:text-3xl whitespace-nowrap">
                            <Link href="/">
                                <i className="fa-solid fa-cart-arrow-down mr-2"></i>
                                Fresh Cart
                            </Link>
                        </div>

                        {/* Left Menu */}
                        <ul className="hidden lg:flex gap-4 items-center">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/Products">Products</Link></li>
                            {session && <li><Link className="relative" href="/Cart">Cart
                                {numberOfItems > 0 && <span className="absolute top-[-10px] end-[-10px] flex justify-center items-center bg-white text-black rounded-lg size-5 ">{numberOfItems}</span>} </Link></li>}
                            <li><Link href="/Categoris">Categories</Link></li>
                            <li><Link href="/Brand">Brand</Link></li>                     
                            <li><Link href="/WishList">Wishlist</Link></li>
                            <li><Link href="/allOrders">All Orders</Link></li>
                        </ul>
                    </div>

                    {/* Right Menu */}
                    <ul className="hidden lg:flex gap-4 items-center ml-auto">
                        {!session ? (
                            <>
                                <li className="flex gap-3 text-lg">
                                    <i className="fa-brands fa-facebook"></i>
                                    <i className="fa-brands fa-twitter"></i>
                                    <i className="fa-brands fa-youtube"></i>
                                    <i className="fa-brands fa-instagram"></i>
                                    <i className="fa-brands fa-linkedin"></i>
                                </li>
                                <li><Link href="/Login">Login</Link></li>
                                <li><Link href="/Register">Register</Link></li>
                            </>
                        ) : (
                            <>
                                <li onClick={LogOut} className="cursor-pointer">Signout</li>
                                <li>Hello, {session?.user?.name}</li>
                            </>
                        )}
                    </ul>

                    {/* Hamburger */}
                    <button
                        className="lg:hidden ml-auto text-2xl"
                        onClick={() => setOpen(!open)}
                    >
                        <i className="fa-solid fa-bars"></i>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`lg:hidden ${open ? "block" : "hidden"} bg-emerald-600 p-4`}
                >
                    <ul className="flex flex-col gap-4 items-center">
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/Products">Products</Link></li>
                        {session && <li><Link href="/Cart">Cart</Link></li>}
                        <li><Link href="/Categoris">Categories</Link></li>
                        <li><Link href="/Brand">Brand</Link></li>

                        <hr className="w-full border-white/30" />

                        {!session ? (
                            <>
                                <li className="flex gap-3 text-lg">
                                    <i className="fa-brands fa-facebook"></i>
                                    <i className="fa-brands fa-twitter"></i>
                                    <i className="fa-brands fa-youtube"></i>
                                    <i className="fa-brands fa-instagram"></i>
                                    <i className="fa-brands fa-linkedin"></i>
                                </li>
                                <li><Link href="/Login">Login</Link></li>
                                <li><Link href="/Register">Register</Link></li>
                            </>
                        ) : (
                            <>
                                <li onClick={LogOut}>Signout</li>
                                <li>Hello, {session?.user?.name}</li>
                            </>
                        )}
                    </ul>
                </div>
            </nav>


        </>
    )
}
