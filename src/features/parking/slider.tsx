import sliderItem from '../../../public/images/parking/parking-slider-item.webp'
import { ClientSwiper } from '@/shared/ui/client-swiper'
import { OrderApartment } from '@/shared/order-apartment'
import { motion } from 'motion/react'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface ParkingSliderProps {
  projects: Project[]
}

export const ParkingSlider = ({ projects }: ParkingSliderProps) => {
  return (
    <motion.div
      key="parking-slider"
      initial={{ opacity: 1, x: '50%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="relative z-[19]"
    >
      <Header projects={projects} />

      <ClientSwiper
        slides={[
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
          sliderItem.src,
        ]}
        priority={true}
      />
      <OrderApartment
        title="-1 этаж для ваших автомобилей"
        description="77 парковочных мест. КОмфортное расположение для каждого."
        hideButtons={true}
        className="!absolute top-0 right-0 left-0 m-auto mt-[56px] w-fit"
      />
    </motion.div>
  )
}
