import Image from 'next/image'
import Logo from '../../../../public/images/logo.webp'
import { BurgerMenu } from '@/widgets/nav/header/ui/burger-menu'
import { useMainStore } from '@/views/main'
import { motion } from 'motion/react'
import { AnimatePresence } from 'framer-motion'
import { PersonalConsultationModal } from '@/shared/personal-consultation-modal'
import { useRouter } from 'next/navigation'
import { Project } from '@/shared/api/types'

interface HeaderProps {
  projects?: Project[]
  project_id?: string
}

export const Header = ({ projects, project_id }: HeaderProps) => {
  const { showParking, showFooter, showPersonalConsultationModal } =
    useMainStore()

  const router = useRouter()

  return (
    <header className="tablet-small:text-[14px] tablet-small:pt-[42.5px] tablet-small:px-[44px] absolute top-0 z-[20] w-[100%] px-[20px] pt-[22.5px] text-[10px]">
      <div className={`flex items-center justify-between`}>
        <AnimatePresence>
          {!showFooter ? (
            <motion.div
              key="tel"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <a href="tel:+7 (999) 999 99 99">+7 (999) 999 99 99</a>
            </motion.div>
          ) : (
            <div />
          )}
        </AnimatePresence>
        {!showParking && (
          <motion.div
            key="logo"
            initial={{ x: '0vw' }}
            animate={{ x: showFooter ? 'calc(-50vw + 105px)' : '0vw' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="tablet-small:w-[120px] tablet-small:top-[36px] absolute top-[19px] left-1/2 w-[80px] translate-x-[-50%] cursor-pointer"
            onClick={() => router.push('/')}
          >
            <Image src={Logo.src} alt="logo" width="120" height="31" />
          </motion.div>
        )}

        <div className="tablet-small:gap-[40px] flex items-center gap-[23px] uppercase">
          <AnimatePresence>
            {!showFooter && (
              <motion.div
                key="order-apartment"
                initial={{ opacity: 1, x: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: '10vw' }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="mobile:block hidden cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation()
                  router.push(
                    `/apartments-selection/${projects?.[0]?.id ?? project_id}`,
                  )
                }}
              >
                Подобрать квартиру
              </motion.div>
            )}
          </AnimatePresence>
          <BurgerMenu
            project_id={String(projects?.[0]?.id ?? project_id)}
            color="white"
          />
        </div>
      </div>

      <AnimatePresence>
        {showPersonalConsultationModal && <PersonalConsultationModal />}
      </AnimatePresence>
    </header>
  )
}
