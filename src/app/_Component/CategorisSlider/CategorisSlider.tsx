import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import CategorySwiper from '@/app/CategorySwiper/CategorySwiper';

export default async function CategorisSlider() {


    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
    const { data } = await res.json()

    return <>
        <CategorySwiper categories = {data}/>

    </>
}
