import { ClientSwiper } from '@/shared/ui/client-swiper'
import galleryImage from '../../../../public/images/home/gallery.webp'
import { motion } from 'motion/react'
import { useMainStore } from '@/views/main'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface InfoGalleryProps {
  projects: Project[]
}

export const InfoGallery = ({ projects }: InfoGalleryProps) => {
  const { showFirstEnvironment } = useMainStore()

  return (
    <motion.div
      key="gallery"
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute top-0 left-0 h-screen w-screen"
    >
      <Header projects={projects} />

      <div className="desktop-small:left-[110px] desktop-small:text-[22px] tablet-small:text-[20px] tablet-small:pr-[60px] tablet-small:left-[65px] absolute top-[135px] left-[45px] z-[21] max-w-[787px] pr-[40px] text-[18px]">
        Авторский фасад из царского кирпича и изумрудной меди.
        <br />
        Эстетика, впитавшая ритм старого города и уверенность современности.
      </div>

      <ClientSwiper
        slides={[
          galleryImage.src,
          galleryImage.src,
          galleryImage.src,
          galleryImage.src,
          galleryImage.src,
        ]}
        priority={true}
        swiperSlideClickAction={showFirstEnvironment}
      />
    </motion.div>
  )
}
