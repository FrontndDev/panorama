'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import dayHouseImage from '../../../../public/images/home/day-house.png'
import dayCloudsImage from '../../../../public/images/home/day-clouds.webp'
import eveningHouseAndCloudsImage from '../../../../public/images/home/evening-house-and-clouds.png'
import nightHouseAndCloudsImage from '../../../../public/images/home/night-house-and-clouds.png'
import { HomeClouds } from '@/features/home/home-clouds'
import { OrderApartment } from '@/shared/order-apartment'
import { ChangeTimeDay } from '@/features/change-time-day'
import { useEffect, useState } from 'react'
import { Project } from '@/shared/api/types'
import { Header } from '@/widgets/nav/header'

interface InfoFirstProps {
  projects: Project[]
}

export const InfoFirst = ({ projects }: InfoFirstProps) => {
  const [selectedDay, setSelectedDay] = useState('day')
  const [pageIsLoaded, setPageIsLoaded] = useState(false)

  useEffect(() => {
    setPageIsLoaded(true)
  })

  return (
    <section className="relative h-[100dvh] overflow-hidden pt-[67px]">
      <Header projects={projects} />
      <ChangeTimeDay selectedDay={selectedDay} changeTime={setSelectedDay} />
      <HomeClouds />
      <OrderApartment
        className="tablet-small:!pt-[84px] mobile:!pt-[60px] !pt-[50px]"
        projects={projects}
      />
      <AnimatePresence>
        {selectedDay === 'day' && (
          <>
            <motion.div
              initial={{
                opacity: pageIsLoaded ? 0 : 1,
                height: pageIsLoaded ? '100vh' : '145dvh',
              }}
              animate={{ opacity: 1, height: '100dvh' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="absolute inset-0 z-1"
            >
              <Image
                src={dayHouseImage.src}
                fill
                priority
                alt=""
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            >
              <Image
                priority
                src={dayCloudsImage.src}
                fill
                alt=""
                className="z-0 object-cover"
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDay === 'evening' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 z-1"
          >
            <Image
              priority
              src={eveningHouseAndCloudsImage.src}
              fill
              alt=""
              className="z-0 object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDay === 'night' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <Image
              priority
              src={nightHouseAndCloudsImage.src}
              fill
              alt=""
              className="z-0 object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-dark-gradient absolute inset-0 z-5" />
    </section>
  )
}
