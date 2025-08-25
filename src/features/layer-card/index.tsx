import Image from 'next/image'
import apartmentImage from '../../../public/images/apartment-item.png'
import { Badge } from '@/shared/ui/badge'
import { Flat } from '@/shared/api/types'

interface LayerCardProps {
  card: Flat
  onClick: () => void
}

export const LayerCard = ({ card, onClick }: LayerCardProps) => {
  return (
    <div
      className="relative flex h-fit w-[200px] cursor-pointer flex-col rounded-[12px] bg-white px-[14px] pt-[6px] pb-[18px] shadow-[2px_2px_10px_1px_#00000026]"
      onClick={onClick}
    >
      <Badge label="promo info" className="absolute top-0 right-0 z-1" />

      <div className="relative h-[168px] w-[172px]">
        <Image
          src={card.image ?? apartmentImage.src}
          alt="error-image"
          fill
          className="object-contain"
        />
      </div>

      <div className="pt-[8px]">
        <div className="text-[16px] text-[#4D4D4D] uppercase">
          {card.area_m2}М2
        </div>
        {/*<div className="flex items-center justify-between pt-[8px] text-[10px] text-[#4D4D4D] uppercase">*/}
        {/*  <div className="uppercase">со скидкой</div>*/}
        {/*  <div>56 111 369 ₽</div>*/}
        {/*</div>*/}

        <div className="flex items-center justify-between pt-[8px] text-[10px] text-[#4D4D4D] uppercase">
          <div className="uppercase">стоимость</div>
          <div className="text-[#AFB1B6]">{card.final_price} ₽</div>
        </div>

        <div className="flex items-center justify-between pt-[8px] text-[10px] text-[#4D4D4D] uppercase">
          <div className="uppercase">этаж</div>
          <div>{card.floor_number}</div>
        </div>
        <div className="flex items-center justify-between pt-[8px] text-[10px] text-[#4D4D4D] uppercase">
          <div className="uppercase">спален</div>
          <div>{card.bedrooms_count ?? 0}</div>
        </div>
      </div>
    </div>
  )
}
