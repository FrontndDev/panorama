export const ButtonGroup = ({
  label,
  items,
  className,
  classNameItem,
  onItemClick,
  activeValue,
}: {
  label?: string
  items: { label: string; value: string }[]
  className?: string
  classNameItem?: string
  onItemClick?: (value: string) => void
  activeValue?: string
}) => {
  return (
    <div className="flex flex-col gap-[4px]">
      {label && <div className="text-[10px] text-black uppercase">{label}</div>}
      <div className={`flex ${className}`}>
        {items.map((item) => {
          const isActive = activeValue === item.value
          return (
            <div
              key={item.value}
              className={`${classNameItem} flex h-[40px] w-[48px] cursor-pointer items-center justify-center border-[0.5px] text-[12px] duration-300 ease-in-out first:rounded-tl-[12px] first:rounded-bl-[12px] last:rounded-tr-[12px] last:rounded-br-[12px] hover:shadow-[0_8px_16px_rgba(31,61,53,0.4)] ${
                isActive
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                  : 'border-[var(--color-primary)] text-[#4D4D4D] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
              }`}
              onClick={() => onItemClick?.(item.value)}
            >
              {item.label}
            </div>
          )
        })}
      </div>
    </div>
  )
}
