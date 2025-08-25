import sliderItem from '../../../../public/images/amenities-slider-item.webp'
import { ClientSwiper } from '@/shared/ui/client-swiper'
import { OrderApartment } from '@/shared/order-apartment'
import { motion } from 'motion/react'

export const AmenitiesSlider = () => {
  return (
    <motion.div
      key="amenities-slider"
      initial={{ opacity: 0 }} // появляемся с левой стороны
      animate={{ opacity: 1 }}
      exit={{ y: '-100%' }} // на unmount — уходим вправо
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="absolute inset-0 z-[21]"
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
        className="!absolute top-0 right-0 left-0 m-auto mt-[56px] w-fit"
      />
    </motion.div>
  )
}
