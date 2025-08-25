import Image from 'next/image'
import { TelegramIcon } from '@/shared/ui/icons/telegram-icon'
import { WhatsappIcon } from '@/shared/ui/icons/whatsapp-icon'
import { EmailIcon } from '@/shared/ui/icons/email-icon'
import mapImage from '../../../../public/images/map.webp'
import { Button } from '@/shared/ui/button'
import { motion } from 'motion/react'
import { Header } from '@/widgets/nav/header'
import { Project } from '@/shared/api/types'
import { useNavigation } from '@/shared/libs/router/useNavigation'

interface FooterProps {
  projects: Project[]
}

export const Footer = ({ projects }: FooterProps) => {
  const { goToApartments } = useNavigation()

  return (
    <motion.footer
      key="footer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="bg-primary fixed inset-0 z-[30] h-full w-full"
    >
      <Header projects={projects} />

      <div className="flex flex-col gap-[84px] pt-[151px] pb-[20px]">
        <div className="desktop:pl-[117px] tablet-small:gap-0 flex flex-wrap items-start justify-between gap-[30px_20px] pr-[37px] pl-[37px]">
          <div className="desktop-small:w-full desktop-small:max-w-[325px] flex flex-col gap-[14px]">
            <div className="text-[10px]">Адрес</div>
            <div className="tablet-small:text-[16px] w-full max-w-[273px] text-[14px] uppercase">
              Жилой комплекс «Артефакт» г. Ростов-на-Дону Набережная реки Дон
              ул. Береговая, 59
            </div>
          </div>
          <div className="desktop-small:max-w-[325px] desktop-small:w-full flex flex-col gap-[14px]">
            <div className="text-[16px]">+7 (495) 999 99 99</div>
            <div className="flex flex-col">
              <div className="text-[10px] uppercase">
                Время работы отдела продаж
              </div>
              <div className="text-[10px]">
                пн - пт <br /> 10:00 - 18:00
              </div>
            </div>
          </div>
          <div className="flex gap-[12px]">
            <TelegramIcon />
            <WhatsappIcon />
            <EmailIcon />
          </div>
        </div>
      </div>
      <div>
        <Image
          priority
          src={mapImage.src}
          fill
          sizes="100vw"
          alt=""
          className="right-[-1px] object-contain object-bottom"
        />
        <Button
          className="absolute right-0 bottom-[4vw] left-0 m-auto w-[280px]"
          onClick={(e) => {
            e.stopPropagation()
            goToApartments(projects[0].id)
          }}
        >
          Подобрать квартиру
        </Button>
      </div>
    </motion.footer>
  )
}
