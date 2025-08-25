'use client'

import { Button } from '@/shared/ui/button'
import { motion } from 'motion/react'
import React from 'react'
import { useMainStore } from '@/views/main'
import { Project } from '@/shared/api/types'
import { useNavigation } from '@/shared/libs/router/useNavigation'

interface ParkingInfoProps {
  projects?: Project[]
}

export const ParkingInfo = ({ projects }: ParkingInfoProps) => {
  const { goToApartments } = useNavigation()

  const { toggleShowPersonalConsultationModal } = useMainStore()

  const selectApartment = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (projects) {
      goToApartments(projects[0]?.id)
    } else {
      alert('Функция находится на стадии разработки')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="desktop:pt-[167px] desktop:pr-[89px] desktop:pb-[64px] desktop:pl-[52px] mobile:px-[20px] mobile:pb-[20px] bg-primary text-secondary-light tablet-small:h-full tablet-small:w-[50vw] absolute top-0 bottom-0 left-0 flex h-1/2 w-full flex-col justify-between px-[10px] pt-[117px] pb-[10px]"
    >
      <div className="desktop:w-[449px] tablet-small:text-start mobile:gap-[18px] flex flex-col gap-[10px] text-center">
        <h2 className="tablet-small:text-[16px] small-mobile:text-[14px] text-[12px] uppercase">
          ВДОХНОВЛЁН ПРОШЛЫМ. СОЗДАН ДЛЯ БУДУЩЕГО.
        </h2>
        <h4 className="tablet-small:text-[12px] small-mobile:text-[10px] text-[8px] uppercase">
          In ultricies fermentum aliquet. Pellentesque dui magna, condimentum
          non ullamcorper at, cursus in sem.
        </h4>
      </div>
      <div className="tablet-small:flex-row tablet-small:gap-[18px] flex flex-col gap-[10px]">
        <Button
          className="tablet-small:max-w-[280px] w-full"
          onClick={(e) => {
            e.stopPropagation()
            toggleShowPersonalConsultationModal()
          }}
        >
          Заказать звонок
        </Button>
        <Button
          className="tablet-small:max-w-[280px] w-full"
          variant="secondary"
          onClick={selectApartment}
        >
          Выбрать квартиру
        </Button>
      </div>
    </motion.div>
  )
}
