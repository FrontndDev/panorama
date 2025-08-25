import { ClientSwiper } from '@/shared/ui/client-swiper'
import sliderItem from '../../../../public/images/environment/slider-item.webp'
import { motion } from 'motion/react'
import { useMainStore } from '@/views/main'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface EnvironmentSliderProps {
  projects: Project[]
}

export const EnvironmentSlider = ({ projects }: EnvironmentSliderProps) => {
  const { setShowLobbySlider } = useMainStore()
  return (
    <motion.div
      key="environment-slider"
      initial={{ opacity: 0 }} // появляемся с левой стороны
      animate={{ opacity: 1 }}
      exit={{ y: '-100%' }} // на unmount — уходим вправо
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      className="absolute inset-0 z-[21]"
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
        swiperSlideClickAction={setShowLobbySlider}
      />
    </motion.div>
  )
}
