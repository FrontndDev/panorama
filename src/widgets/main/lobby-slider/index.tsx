'use client'

import sliderItem from '../../../../public/images/lobby-slider-item.webp'
import { ClientSwiper } from '@/shared/ui/client-swiper'
import { OrderApartment } from '@/shared/order-apartment'
import { motion } from 'motion/react'
import { useState } from 'react'

export const LobbySlider = () => {
  const [exitAnimation] = useState(false)

  return (
    <motion.div
      key="lobby-slider"
      initial={{ y: '100%', x: 0 }}
      animate={
        exitAnimation
          ? { opacity: 0, x: '50%', y: 0 } // уходим вправо, по y фиксим 0
          : { y: '0%', x: 0 } // появляемся снизу, по x фикс 0
      }
      exit={{ opacity: 0, x: '50%', y: 0 }} // при unmount уходим вправо
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="relative z-30"
    >
      <ClientSwiper
        slides={[
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
        ]}
      />
      <OrderApartment
        hideButtons={true}
        className="tablet-small:mt-[56px] !absolute top-0 right-0 left-0 m-auto w-fit"
      />
    </motion.div>
  )
}
