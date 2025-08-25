'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { CustomNavigation } from '@/features/client-swiper/navigation'
import { CustomPagination } from '@/features/client-swiper/pagination'
import { Swiper as SwiperType } from 'swiper'

interface ClientSwiperProps {
  slides: string[]
  swiperSlideClickAction?: () => void
  priority?: boolean
}

export const ClientSwiper = ({
  slides,
  swiperSlideClickAction,
  priority = false,
}: ClientSwiperProps) => {
  const prevRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null)

  return (
    <div className="relative select-none">
      <CustomNavigation
        prevRef={prevRef}
        nextRef={nextRef}
        activeIndex={activeIndex}
        slidesLength={slides.length}
      />

      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        modules={[Navigation]}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        onSwiper={(swiper) => {
          setSwiperInstance(swiper)
          setTimeout(() => {
            const navigation = swiper?.params?.navigation as any
            if (navigation) {
              navigation.prevEl = prevRef.current
              navigation.nextEl = nextRef.current
              swiper.navigation.init()
              swiper.navigation.update()
            }
          })
        }}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index} onClick={swiperSlideClickAction}>
            <div className="relative h-[100dvh] w-full">
              <Image
                priority={priority}
                src={slide}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <CustomPagination
        activeIndex={activeIndex}
        slidesLength={slides.length}
        swiper={swiperInstance}
      />
    </div>
  )
}
