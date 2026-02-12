import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import CategorySwiper from '@/app/CategorySwiper/CategorySwiper';

export default async function CategorisSlider() {


    let res = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
    let { data } = await res.json()

    return <>
        <CategorySwiper categories = {data}/>

    </>
}
