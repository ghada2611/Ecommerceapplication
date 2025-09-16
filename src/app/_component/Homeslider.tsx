'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import slider1 from '../../assets/images/slider-image-1.jpeg'
import slider2 from '../../assets/images/slider-image-2.jpeg'
import slider3 from '../../assets/images/slider-image-3.jpeg'
import blog1 from '../../assets/images/blog-img-1.jpeg'
import blog2 from '../../assets/images/blog-img-2.jpeg'
import Image from 'next/image';

export default function Homeslider() {
    return (
        
        <div className='flex my-5'>
            <div className='w-3/4'>
               
                    <Swiper
                        spaceBetween={50}
                        slidesPerView={1}
                       loop={true}
    autoplay={{ delay: 2500 }}
    pagination={{ clickable: true }}
    modules={[Autoplay, Pagination]}

                    >
                        <SwiperSlide>
                            <Image src={slider1} alt='' className='w-full h-[400px] object-cover'></Image>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Image src={slider2} alt='' className='w-full h-[400px] object-cover'></Image>
                        </SwiperSlide>
                        <SwiperSlide>
                            <Image src={slider3} alt='' className='w-full h-[400px] object-cover'></Image>
                        </SwiperSlide>


                    </Swiper>
               
            </div>
        
                <div className='w-1/4 '>
                <Image src={blog1} alt='' className='h-[200px] object-cover'></Image>
                <Image src={blog2} alt='' className='h-[200px] object-cover'></Image>
                </div>

        </div>
    )
}
