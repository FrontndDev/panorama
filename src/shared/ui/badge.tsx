export const Badge = ({
  label,
  className,
}: {
  label: string
  className?: string
}) => {
  return (
    <div
      className={`tablet:text-[14px] bg-primary-light tablet:py-[8px] small-mobile:text-[12px] flex w-[137px] items-center justify-center rounded-[12px] py-[4px] text-[10px] text-white uppercase ${className}`}
    >
      {label}
    </div>
  )
}
