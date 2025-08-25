'use client'

import { AnimatePresence } from 'framer-motion'
import { motion } from 'motion/react'
import { BurgerMenu } from '@/widgets/nav/header/ui/burger-menu'
import { useMainStore } from '@/views/main'
import Link from 'next/link'
import { PersonalConsultationModal } from '@/shared/personal-consultation-modal'
import { useNavigation } from '@/shared/libs/router/useNavigation'

interface HeaderSecondProps {
  project_id: string
}

export const HeaderSecond = ({ project_id }: HeaderSecondProps) => {
  const { showPersonalConsultationModal } = useMainStore()
  const { goToApartments } = useNavigation()

  return (
    <header className="tablet-small:text-[14px] tablet-small:px-[44px] tablet-small:pt-[42.5px] small-mobile:text-[12px] flex items-center justify-between px-[20px] pt-[22.5px] text-[10px]">
      <div className="tablet-small:gap-[24px] flex items-center gap-[18px]">
        <Link href="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="11"
            viewBox="0 0 107 11"
            fill="none"
            className="tablet-small:w-[107px] w-[50px] cursor-pointer"
          >
            <path d="M105 5.414H6.229" stroke="#3A3A3A" />
            <path d="M2 5.5L7 2.5V8.5L2 5.5Z" fill="#3A3A3A" />
          </svg>
        </Link>
        <div className="text-black">+7 (999) 999 99 99</div>
      </div>

      <div className="tablet-small:gap-[40px] flex items-center gap-[23px] uppercase">
        <AnimatePresence>
          <motion.div
            key="order-apartment"
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: '10vw' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="cursor-pointer text-black"
            onClick={(e) => {
              e.stopPropagation()
              goToApartments(project_id)
            }}
          >
            Подобрать квартиру
          </motion.div>
        </AnimatePresence>
        <BurgerMenu project_id={project_id} color="black" />
      </div>

      <AnimatePresence>
        {showPersonalConsultationModal && <PersonalConsultationModal />}
      </AnimatePresence>
    </header>
  )
}
