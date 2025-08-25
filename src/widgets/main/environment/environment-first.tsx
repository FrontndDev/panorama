'use client'

import { motion } from 'framer-motion'
import secondImage from '../../../../public/images/environment/second.webp'
import thirdImage from '../../../../public/images/environment/third.webp'
import Image from 'next/image'
import { OrderApartment } from '@/shared/order-apartment'
import { useState } from 'react'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface InfoFirstProps {
  projects: Project[]
}

export const EnvironmentFirst = ({ projects }: InfoFirstProps) => {
  const [isRevealed] = useState(false)

  return (
    <motion.div
      initial={{ y: '100%', x: 0 }}
      animate={{ y: '0%', x: 0 }}
      exit={{ opacity: 0 }} // при unmount уходим вправо
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute inset-0 z-30"
    >
      <Header projects={projects} />

      <OrderApartment
        projects={projects}
        title="ТИШИНА ВНУТРЕННЕГО МИРА"
        description="Озеленённый сад, в котором можно остановиться и выдохнуть. <br> Детали ландшафта продуманы не для декора — для жизни."
        className="m-auto"
      />

      {/* Второе изображение */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isRevealed ? 0 : 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <Image
          src={secondImage.src}
          fill
          priority
          alt=""
          className="object-cover"
        />
      </motion.div>

      {/* Третье изображение */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isRevealed ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="absolute inset-0"
      >
        <Image
          src={thirdImage.src}
          fill
          priority
          alt=""
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  )
}
