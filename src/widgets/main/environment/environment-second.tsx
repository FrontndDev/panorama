'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import sliderItem from '../../../../public/images/environment/slider-item.webp'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface EnvironmentSecondProps {
  projects: Project[]
}

export const EnvironmentSecond = ({ projects }: EnvironmentSecondProps) => {
  return (
    <motion.div
      key="environment-second"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute inset-0 z-10"
    >
      <Header projects={projects} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.8, ease: 'easeInOut' },
        }}
        className="relative z-1"
      >
        <div
          className={`right-unset tablet-small:px-0 align-center tablet-small:gap-[18px] bg-primary text-secondary-light tablet-small:h-[100dvh] tablet-small:w-[50vw] absolute top-0 right-0 bottom-0 left-0 flex h-[50dvh] w-[100vw] flex-col items-center justify-center gap-[8px] px-[10px] text-center`}
        >
          <div className="tablet-small:text-[20px] small-mobile:text-[22px] text-[18px] uppercase">
            3 СЕКЦИИ ПО 7 ЭТАЖЕЙ
          </div>
          <div className="tablet-small:text-[34px] small-mobile:text-[40px] tablet-small:pt-[14px] text-[30px]">
            51 КВАРТИРА
          </div>
          <div className="tablet-small:text-[18px] small-mobile:text-[22px] tablet-small:w-[325px] text-[16px] font-[400] uppercase">
            77 ПАРКОВОЧНЫХ МЕСТ
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.8, ease: 'easeInOut' },
        }}
        className="tablet-small:h-[100dvh] tablet-small:w-[50vw] tablet-small:top-0 absolute right-0 bottom-0 h-[50dvh] w-[100vw]"
      >
        <Image
          priority
          src={sliderItem.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  )
}
