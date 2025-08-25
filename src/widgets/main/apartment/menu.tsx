import Link from 'next/link'

export const ApartmentMenu = ({ className }: { className?: string }) => {
  return (
    <div
      className={`small-mobile:text-[12px] desktop:px-[25px] desktop:pt-[9px] desktop:gap-[12px] small-mobile:px-[10px] flex flex-col items-end gap-[6px] border-r-[0.5px] border-black px-[6px] pt-[4px] pb-[4px] text-[8px] text-[#4D4D4D] ${className}`}
    >
      <Link href="" className="desktop:py-[4px] py-[1px]">
        О проекте
      </Link>
      <Link href="">Благоустройства</Link>
      <Link href="">Удобства</Link>
    </div>
  )
}
