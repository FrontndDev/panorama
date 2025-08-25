'use client'

import Image from 'next/image'
import BurgerLogo from '../../../../../public/images/burger-logo.webp'
import { TelegramIcon } from '@/shared/ui/icons/telegram-icon'
import { WhatsappIcon } from '@/shared/ui/icons/whatsapp-icon'
import { EmailIcon } from '@/shared/ui/icons/email-icon'
import { CrossIcon } from '@/shared/ui/icons/cross-icon'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMainStore } from '@/views/main'
import { useNavigation } from '@/shared/libs/router/useNavigation'

interface BurgerMenuProps {
  project_id: string
  color: string
}

export const BurgerMenu = ({ project_id, color }: BurgerMenuProps) => {
  const { toggleShowPersonalConsultationModal } = useMainStore()
  const { goToApartments } = useNavigation()

  const nav = [
    { href: 'about-project', name: 'О проекте' },
    { href: 'architecture', name: 'Архитектура' },
    { href: 'interiors', name: 'Интерьеры' },
    { href: 'improvement', name: 'Благоустройство' },
    { href: 'facilities', name: 'Удобства' },
    { href: 'parking', name: 'Паркинг' },
  ]

  const [showBurger, setShowBurger] = useState(false)

  const selectApartment = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation()
    goToApartments(project_id)
  }

  return (
    <div className="relative">
      <div
        className="c tablet-small:gap-[5px] flex cursor-pointer flex-col gap-[3px]"
        onClick={() => setShowBurger(true)}
      >
        <div
          className={`tablet-small:w-[20px] h-[2px] w-[15px] rounded-[1px] bg-${color}`}
        />
        <div
          className={`tablet-small:w-[20px] h-[2px] w-[15px] rounded-[1px] bg-${color}`}
        />
        <div
          className={`tablet-small:w-[20px] h-[2px] w-[15px] rounded-[1px] bg-${color}`}
        />
      </div>

      <AnimatePresence>
        {showBurger && (
          <>
            <motion.div
              key="burger-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="tablet:w-[50vw] small-mobile:w-[420px] small-mobile:px-[44px] small-mobile:pt-[32px] small-mobile:pb-[81px] fixed top-0 right-0 bottom-0 z-101 flex w-[100vw] flex-col justify-between bg-[var(--color-primary)] px-[20px] pt-[20px] pb-[45px]"
            >
              <div>
                <div>
                  <Image
                    width="152"
                    height="56"
                    src={BurgerLogo.src}
                    alt="logo"
                    className="tablet-small:w-[152px] w-[120px]"
                  />
                  <nav className="tablet-small:pt-[43px] flex flex-col gap-[14px] pt-[30px] pl-[14px]">
                    {nav.map((i) => (
                      <a
                        href="#"
                        key={i.href}
                        className="tablet-small:text-[16px] text-[14px]"
                      >
                        {i.name}
                      </a>
                    ))}
                  </nav>
                </div>

                <div
                  onClick={() => setShowBurger(false)}
                  className="tablet-small:top-[60px] tablet-small:right-[50px] absolute top-[40px] right-[30px] flex h-[24px] w-[24px] cursor-pointer items-center justify-center"
                >
                  <CrossIcon />
                </div>
              </div>

              <div className="desktop:gap-[80px] flex flex-col gap-[50px] pl-[14px]">
                <nav className="flex flex-col gap-[14px]">
                  <a href="#" className="text-[var(--color-secondary)]">
                    Условия покупки
                  </a>
                  <a href="#" className="text-[var(--color-secondary)]">
                    Контакты
                  </a>
                </nav>

                <div className="flex flex-col gap-[32px]">
                  <a
                    href="tel:+7 (999) 999 99 99"
                    className="tablet-small:!text-[16px] text-[14px] text-[var(--color-secondary)]"
                  >
                    +7 (999) 999 99 99
                  </a>

                  <div className="desktop:items-center flex items-end justify-between">
                    <div className="desktop:flex-row desktop:gap-[24px] flex flex-col gap-[14px]">
                      <div
                        className="cursor-pointer border-b-[0.5px] px-[12px] py-[4px] text-[var(--color-secondary)]"
                        onClick={selectApartment}
                      >
                        Выбрать квартиру
                      </div>
                      <div
                        className="cursor-pointer border-b-[0.5px] px-[12px] py-[4px] text-[var(--color-secondary)]"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleShowPersonalConsultationModal()
                        }}
                      >
                        Заказать звонок
                      </div>
                    </div>
                    <div className="flex gap-[12px]">
                      <TelegramIcon />
                      <WhatsappIcon />
                      <EmailIcon />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <div
              className="fixed inset-0 z-[100] h-[100dvh] w-[100vw] cursor-pointer"
              onClick={() => setShowBurger(false)}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
