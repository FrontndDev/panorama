import { FormEvent } from 'react'

interface InputProps {
  label: string
  placeholder: string
  value: string
  onInput: (value: string) => void
}

export const Input = ({ label, placeholder, value, onInput }: InputProps) => {
  return (
    <div className="small-mobile:gap-[11px] flex flex-col gap-[8px]">
      <div className="small-mobile:text-[12px] text-[10px] text-[var(--color-secondary-light)] uppercase">
        {label}
      </div>
      <input
        type="text"
        placeholder={placeholder}
        className="small-mobile:text-[12px] appearance-none border-none bg-transparent pl-[12px] text-[10px] text-white outline-none placeholder:text-[var(--color-gray-600)] placeholder:uppercase"
        value={value}
        onInput={(e: FormEvent<HTMLInputElement>) =>
          onInput((e.target as HTMLInputElement).value)
        }
      />

      <div className="h-[1px] w-full bg-[var(--color-secondary-light)]" />
    </div>
  )
}
