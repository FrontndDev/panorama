'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useAnimation } from 'framer-motion'
import leftImage from '../../../../public/images/home/third-left.webp'
import rightImage from '../../../../public/images/home/third-right.webp'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'

interface InfoSecondProps {
  projects: Project[]
}

export const InfoSecond = ({ projects }: InfoSecondProps) => {
  const sectionRef = useRef<HTMLElement | null>(null)

  const controlsLeft = useAnimation()
  const controlsRight = useAnimation()
  const controlsInfo = useAnimation()

  return (
    <motion.section
      ref={sectionRef as any}
      key="second"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="relative h-[100dvh] cursor-pointer overflow-hidden"
    >
      <Header projects={projects} />
      <motion.div
        animate={controlsLeft}
        className="tablet-small:h-full tablet-small:w-1/2 absolute top-0 bottom-0 left-0 h-1/2 w-full"
      >
        <Image
          priority
          src={leftImage.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={controlsRight}
        className="absolute top-0 left-0 h-full w-1/2"
      >
        <Image
          src={rightImage.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        animate={controlsInfo}
        className="tablet-small:top-0 tablet-small:h-full tablet-small:w-1/2 absolute right-0 bottom-0 flex h-1/2 w-full items-center justify-center"
      >
        <div
          className={`tablet-small:px-0 align-center tablet-small:gap-[18px] tablet-small:h-[100dvh] tablet-small:w-[50vw] bg-primary text-secondary-light absolute top-0 right-0 bottom-0 flex h-full w-full flex-col items-center justify-center gap-[8px] px-[10px] text-center`}
        >
          <div className="tablet-small:text-[18px] small-mobile:text-[24px] text-[16px] font-bold uppercase">
            О проекте
          </div>
          <div className="tablet-small:text-[16px] small-mobile:text-[12px] tablet-small:pt-[14px] max-w-[449px] text-[10px] font-bold">
            Это архитектурный объект, <br />
            созданный стать частью городской
            <br />
            культуры.
            <br />
            <br />
            Проект объединяет эстетику,
            <br />
            инженерную точность и безупречное
            <br />
            ощущение пространства.
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
