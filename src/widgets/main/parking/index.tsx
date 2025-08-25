import { motion } from 'motion/react'
import Image from 'next/image'
import parkingImage from '../../../../public/images/parking/parking.webp'
import { ParkingInfo } from '@/features/parking/info'
import { useMainStore } from '@/views/main'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface ParkingProps {
  projects: Project[]
}

export const Parking = ({ projects }: ParkingProps) => {
  const { setShowParkingSlider } = useMainStore()

  return (
    <motion.div
      key="parking"
      initial={{ opacity: 1, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className={`absolute inset-0 z-20`}
    >
      <Header projects={projects} />

      <ParkingInfo />

      <motion.div
        initial={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: '-100%' }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="tablet-small:h-full tablet-small:w-1/2 tablet-small:top-0 absolute right-0 bottom-0 h-1/2 w-full"
        onClick={setShowParkingSlider}
      >
        <Image
          priority
          src={parkingImage.src}
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  )
}
