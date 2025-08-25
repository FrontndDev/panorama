import { ComponentProps, FC, ReactNode } from 'react'
import { VariantProps } from 'tailwind-variants'
import { cva } from 'class-variance-authority'
import { cn } from '@/shared/utils'

const buttonVariants = cva(
  'tablet:text-[14px] small-mobile:!text-[12px] !text-[10px] !border-[0.5px] border-transparent uppercase rounded-[12px] group flex gap-1.5 justify-center items-center text-white text-sm cursor-pointer select-none transition-all duration-300 whitespace-nowrap',
  {
    variants: {
      variant: {
        primary:
          'text-[var(--color-secondary-light)] bg-[var(--color-primary-light)] hover:bg-[var(--color-primary)] disabled:opacity-50',
        primaryDark:
          'text-[var(--color-secondary-light)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] disabled:opacity-50',
        secondary:
          'border-[0.5px] border-[var(--color-secondary-light)] bg-[#F8F2F066] text-[var(--color-secondary-light)] hover:bg-[#F8F2F0CC] disabled:bg-[#F8F2F066] disabled:border-[#F8F2F066] disabled:text-[#F8F2F066]',

        secondaryLight:
          'text-[var(--color-primary)] bg-[var(--color-secondary-light)] hover:bg-[var(--color-secondary)] disabled:opacity-50',
        icon: 'bg-[linear-gradient(var(--primary-transparent),var(--primary-transparent-hover))] size-10 p-0 justify-center',
        bordered:
          'border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary-light)] hover:text-white',
        ghost: 'bg-transparent text-[var(--color-primary)] transition-all',
      },
      size: {
        small: 'h-[31px] px-[16px] text-[12px]',
        default: 'h-[32px] tablet:h-[42px] small-mobile:h-[36px] px-[20px]',
        big: 'px-8 py-5',
      },
      topIcon: {
        noTopIcon: '',
        topIcon: 'flex-col',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  children?: ReactNode
  loading?: boolean
}

export const Button: FC<ButtonProps> = ({
  children,
  variant = 'secondaryLight',
  size,
  className,
  type,
  disabled,
  loading,
  ...props
}) => {
  return (
    <button
      type={type}
      className={cn(
        buttonVariants({
          variant,
          size,
        }),
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <div className="size-4 animate-spin rounded-full border-t-2 border-white" />
      ) : (
        <>{children}</>
      )}
    </button>
  )
}
