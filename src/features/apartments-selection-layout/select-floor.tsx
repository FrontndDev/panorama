import { ArrowIcon } from '@/shared/ui/icons/arrow-icon'

export const SelectFloor = () => {
  return (
    <div className="flex flex-col gap-[14px]">
      <div className="rotate-180 cursor-pointer">
        <ArrowIcon />
      </div>
      <div className="text-[#4D4D4D]">
        <div className="text-[32px]">4</div>
        <div className="text-[14px]">этаж</div>
      </div>
      <div className="cursor-pointer">
        <ArrowIcon />
      </div>
    </div>
  )
}
