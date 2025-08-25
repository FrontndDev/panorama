import { Swiper as SwiperType } from 'swiper'
import React from 'react'

interface CustomPaginationProps {
  activeIndex: number
  slidesLength: number
  swiper: SwiperType | null
}

export const CustomPagination = ({
  activeIndex,
  slidesLength,
  swiper,
}: CustomPaginationProps) => {
  return (
    <div className="absolute bottom-6 left-1/2 z-20 flex h-[10px] w-[100%] -translate-x-1/2 gap-[23px] px-[56px]">
      {Array.from({ length: slidesLength }).map((_, index) => (
        <div
          key={index}
          onClick={() => swiper && swiper.slideTo(index)}
          className={`h-[100%] w-[100%] cursor-pointer rounded-full transition-all duration-300 ${
            index === activeIndex
              ? 'bg-[var(--color-secondary-light)]'
              : 'bg-[var(--color-secondary-light)] opacity-50'
          }`}
        />
      ))}
    </div>
  )
}
