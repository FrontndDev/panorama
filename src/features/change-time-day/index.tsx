import { motion } from 'motion/react'

export const ChangeTimeDay = ({
  selectedDay,
  changeTime,
}: {
  selectedDay: string
  changeTime: (value: string) => void
}) => {
  const timeOfDays = [
    {
      name: 'День',
      value: 'day',
      styles:
        'rounded-tl-[12px] rounded-bl-[12px] border-[0.5px] border-[var(--color-secondary-light)]',
    },
    {
      name: 'Вечер',
      value: 'evening',
      styles: 'border-[0.5px] border-[var(--color-secondary-light)]',
    },
    {
      name: 'Ночь',
      value: 'night',
      styles:
        'rounded-tr-[12px] rounded-br-[12px] border-[0.5px] border-[var(--color-secondary-light)]',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="tablet-small:top-[95px] tablat-small:right-[44px] absolute top-[70px] right-[20px] z-11 flex cursor-pointer"
    >
      {timeOfDays.map((day) => (
        <div
          className={`${day.styles} tablet-small:text-[14px] tablet-small:px-[20px] tablet-small:py-[10px] mobile:text-[12px] px-[16px] py-[8px] text-[10px] ${selectedDay === day.value && 'bg-[var(--color-secondary-light)] text-[var(--color-primary)]'}`}
          key={day.value}
          onClick={(e) => {
            e.stopPropagation()
            changeTime(day.value)
          }}
        >
          {day.name}
        </div>
      ))}
    </motion.div>
  )
}
