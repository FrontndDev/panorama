import { motion } from 'motion/react'
import { CrossIcon } from '@/shared/ui/icons/cross-icon'
import { useMainStore } from '@/views/main'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Checkbox } from '@/shared/ui/checkbox'
import { Portal } from '@/shared/portal'
import { leaveRequest } from '@/shared/personal-consultation-modal/api'
import React, { useState } from 'react'

export const PersonalConsultationModal = () => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [consent, toggleConsent] = useState(false)
  // const [email, setEmail] = useState('')

  const { toggleShowPersonalConsultationModal, showPersonalConsultationModal } =
    useMainStore()

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    leaveRequest({ name, phone, consent })
  }

  return (
    <Portal>
      <motion.div
        key="personal-consultation"
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className="tablet:w-[50vw] small-mobile:w-[420px] small-mobile:px-[34px] desktop:px-[44px] small-mobile:pt-[60px] small-mobile:pb-[45px] fixed top-0 bottom-0 left-0 z-101 flex w-[100vw] flex-col overflow-y-auto bg-[var(--color-primary)] px-[20px] pt-[40px] pb-[25px]"
      >
        <div
          className="small-mobile:top-[44px] small-mobile:right-[44px] absolute top-[15px] right-[15px] flex h-[24px] w-[24px] cursor-pointer items-center justify-center"
          onClick={() => toggleShowPersonalConsultationModal()}
        >
          <CrossIcon />
        </div>

        <div className="w-full max-w-[422px]">
          <div className="small-mobile:gap-[22px] flex flex-col gap-[15px]">
            <p className="tablet:text-[20px] small-mobile:text-[18px] text-[16px] uppercase">
              Персональная консультация
            </p>
            <p className="tablet:text-[14px] small-mobile:text-[12px] text-[10px] text-[var(--color-gray-500)] uppercase">
              Оставьте свои контактные данные и наш менеджер свяжется с вами.
            </p>
          </div>

          <form onSubmit={submit}>
            <div className="small-mobile:pt-[60px] flex flex-col gap-[28px] pt-[40px]">
              <Input
                label="имя"
                placeholder="Иван Иванов"
                value={name}
                onInput={setName}
              />
              <Input
                label="телефон"
                placeholder="+7 999 999 99 99"
                value={phone}
                onInput={setPhone}
              />
              {/*<Input label="e-mail" placeholder="ivanivanov@gmail.com" />*/}
            </div>
            <Checkbox
              className="mt-[24px]"
              text="Согласие на обработку персональных данных"
              checked={consent}
              onChange={toggleConsent}
            />
            <Button
              variant="secondary"
              className="small-mobile:mt-[48px] mt-[34px] w-full"
            >
              Оставить заявку
            </Button>
          </form>
        </div>
      </motion.div>

      {showPersonalConsultationModal && (
        <div
          className="fixed inset-0 z-[100] h-[100dvh] w-[100vw] cursor-pointer"
          onClick={() => toggleShowPersonalConsultationModal(false)}
        />
      )}
    </Portal>
  )
}
