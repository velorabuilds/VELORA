import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function ProjectSlider({ images = [], onOpen }) {
  return (
    <div>
      <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} spaceBetween={12} slidesPerView={1}>
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <img
              src={src}
              alt="slide"
              style={{ width: '100%', borderRadius: 12, cursor: 'pointer' }}
              loading="lazy"
              onClick={() => onOpen && onOpen(i)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
