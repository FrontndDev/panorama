import { Button } from '@/shared/ui/button'

export const ParkingFooter = () => {
  return (
    <div className="desktop-small:flex-row flex w-[100%] flex-col items-center justify-between gap-[20px] pt-[35px]">
      <div className="small-mobile:text-[12px] flex w-full max-w-[387px] justify-between gap-[20px] text-[10px] text-[#4D4D4D]">
        <div className="small-mobile:gap-[24px] flex items-center gap-[12px] uppercase">
          <div className="small-mobile:w-[72px] small-mobile:h-[34px] h-[27px] w-[62px] rounded-[12px] bg-[#61646B]" />
          Продано
        </div>
        <div className="small-mobile:gap-[24px] flex items-center gap-[15px] uppercase">
          <div className="small-mobile:w-[72px] small-mobile:h-[34px] h-[27px] w-[62px] rounded-[12px] bg-[#D7E9D9]" />
          Свободно
        </div>
      </div>
      <div className="mobile:flex-row mobile:w-[unset] flex w-full flex-col gap-[9px_18px]">
        <Button className="mobile:w-[220px] w-full" variant="primaryDark">
          Консультация
        </Button>
        <Button className="mobile:w-[220px] w-full bg-[#1B695433]">
          Галерея
        </Button>
      </div>
    </div>
  )
}
