'use client'

import { Button } from '@/shared/ui/button'
import { motion } from 'motion/react'
import React, { useEffect, useState } from 'react'
import { useMainStore } from '@/views/main'
import { Project } from '@/shared/api/types'
import { useNavigation } from '@/shared/libs/router/useNavigation'

interface OrderApartmentProps {
  hideButtons?: boolean
  className?: string
  onClick?: () => void
  projects?: Project[]
  title?: string
  description?: string
}

export const OrderApartment = ({
  hideButtons,
  className,
  onClick,
  projects,
  title = 'ВДОХНОВЛЁН ПРОШЛЫМ. СОЗДАН ДЛЯ БУДУЩЕГО.',
  description = 'In ultricies fermentum aliquet. Pellentesque dui magna, condimentum non ullamcorper at, cursus in sem.',
}: OrderApartmentProps) => {
  const [paddingTop, setPaddingTop] = useState(38)

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth

      if (width < 420) {
        setPaddingTop(10)
      } else {
        setPaddingTop(18)
      }
    }

    handleResize() // вызвать сразу при монтировании
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const { toggleShowPersonalConsultationModal } = useMainStore()
  const { goToApartments } = useNavigation()

  const selectApartment = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const id = projects?.[0]?.id
    if (!id) {
      return alert('Функция находится на стадии разработки')
    }

    goToApartments(projects[0].id)
  }

  return (
    <div
      className={`tablet-small:pt-[140px] mobile:pt-[125px] relative z-10 m-auto flex h-[100%] w-fit flex-col items-center justify-between pt-[110px] ${className}`}
      onClick={onClick}
    >
      <div className="relative flex w-[100%] flex-col items-center justify-center text-center">
        <motion.h1
          initial={{ opacity: 1, scale: 1.8 }}
          animate={{ opacity: 0, scale: 0.6, height: 20 }}
          transition={{ duration: 0.8, ease: 'linear' }}
          className="tablet-small:text-[22px] small-mobile:text-[20px] w-[324px] text-[18px] whitespace-nowrap"
        >
          {title}
        </motion.h1>

        <motion.h1
          initial={{ scale: 2, opacity: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="tablet-small:text-[16px] small-mobile:text-[14px] absolute top-[2px] text-[12px] whitespace-nowrap"
        >
          {title}
        </motion.h1>

        <motion.div
          initial={{ paddingTop }}
          animate={{ paddingTop }}
          transition={{ duration: 0.8, ease: 'linear' }}
          className="tablet-small:text-[12px] small-mobile:text-[10px] w-[325px] text-[8px] uppercase"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <motion.div
          className="mobile:pt-[12px] flex h-[24px] w-[24px] items-center justify-center pt-[4px]"
          animate={{ y: [0, 6, 0] }} // вверх на 6px и назад
          transition={{
            duration: 0.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 14 8"
            fill="none"
            className="mobile:h-[8px] mobile:w-[14px] h-[6px] w-[11px]"
          >
            <path
              d="M12.2675 0.220813C12.5598 -0.0727101 13.0347 -0.0737327 13.3282 0.218529C13.595 0.484222 13.6201 0.900832 13.4029 1.19491L13.3305 1.27919L7.30647 7.32919C7.03998 7.59682 6.62187 7.62117 6.3278 7.40222L6.24357 7.32923L0.218573 1.27923C-0.0737131 0.985732 -0.0727299 0.510859 0.220769 0.218573C0.487586 -0.0471416 0.904299 -0.070485 1.19746 0.147977L1.28143 0.220769L6.7753 5.7368L12.2675 0.220813Z"
              fill="white"
            />
          </svg>
        </motion.div>
      </div>

      {!hideButtons && (
        <div className="small-mobile:flex-row small-mobile:gap-[18px] small-mobile:pb-[97px] flex flex-col gap-[10px] pb-[20px]">
          <Button
            className="tablet-small:w-[280px] mobile:w-[220px] small-mobile:w-[180px] w-[90vw]"
            onClick={(e) => {
              e.stopPropagation()
              toggleShowPersonalConsultationModal()
            }}
          >
            Заказать звонок
          </Button>
          <Button
            className="tablet-small:w-[280px] mobile:w-[220px] small-mobile:w-[180px] w-[90vw]"
            variant="secondary"
            onClick={selectApartment}
          >
            Выбрать квартиру
          </Button>
        </div>
      )}
    </div>
  )
}
