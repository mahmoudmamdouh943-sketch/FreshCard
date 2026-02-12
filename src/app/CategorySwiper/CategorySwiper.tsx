"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { Category } from '@/Typies/Product.type';

export default function ({ categories } : {categories : Category[]}) {
    return <>
        <div className="container w-[80%] mx-auto text-center">
            <Swiper
                spaceBetween={0}
                slidesPerView={7}
                modules={[Autoplay]}
                autoplay={{
                    delay: 1000
                }}
                breakpoints={{
                    320: {
                        slidesPerView: 3,
                        
                    },
                    // when window width is >= 480px
                    480: {
                        slidesPerView: 3,
                        
                    },
                    // when window width is >= 640px
                    640: {
                        slidesPerView: 7,
                    
                    }
                }}
            >
                {categories?.map((categ : Category) => {
                    return <SwiperSlide>
                        <img src={categ.image} className='w-full h-[150px] object-cover' alt="categoris" />
                        <p className='font-bolder bg-emerald-600 text-white line-clamp-1'>{categ.name}</p>
                    </SwiperSlide>
                })}


            </Swiper>
        </div>


    </>
}
