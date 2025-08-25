import { AnimatePresence, motion } from 'framer-motion'

interface Checkbox {
  className?: string
  text?: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export const Checkbox = ({ className, text, checked, onChange }: Checkbox) => {
  return (
    <label
      className={`flex cursor-pointer items-center select-none ${className}`}
    >
      <div
        className={`small-mobile:h-[24px] small-mobile:w-[24px] relative flex h-[21px] w-[21px] shrink-0 rounded-[6px] border border-[var(--color-secondary-light)] transition`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={() => onChange(!checked)}
          className="sr-only"
        />

        <AnimatePresence>
          {checked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1, ease: 'easeInOut' }}
              className="small-mobile:h-[15px] small-mobile:w-[15px] absolute inset-0 m-auto h-[12px] w-[12px] rounded-[3px] bg-[var(--color-secondary-light)]"
            />
          )}
        </AnimatePresence>
      </div>

      {text && (
        <span className="small-mobile:text-[12px] ml-[12px] text-[10px] text-[var(--color-secondary-light)] uppercase">
          {text}
        </span>
      )}
    </label>
  )
}
