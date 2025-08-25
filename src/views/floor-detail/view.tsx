'use client'

import { Flat } from '@/shared/api/types'
import { useEffect } from 'react'
import { HeaderLayout } from '@/widgets/layouts/header'
import { ApartmentInfo } from '@/shared/apartment-info'
import Image from 'next/image'
import floorImage from '../../../public/images/floor-item.webp'
import { SelectBuilding } from '@/features/select-building'
import { useRedirectIfMobile } from '@/shared/libs/router/useRedirectIfMobile'

interface FloorDetailPageClientProps {
  floor: Flat[] | null
  project_id: string
  floor_number: string
}

export const FloorDetailPageClient = ({
  floor,
  project_id,
}: FloorDetailPageClientProps) => {
  const flat = floor?.[0]
  useRedirectIfMobile(project_id)

  if (!flat) {
    return 'Нет данных'
  }

  return (
    <HeaderLayout project_id={project_id}>
      <div className="desktop:h-[calc(100%-60px)] desktop:px-[45px] desktop:pb-[42px] tablet-small:flex-row tablet-small:h-[calc(100%-60px)] tablet-small:gap-[30px] small-mobile:p-[0_20px_20px_20px] flex h-[calc(100%-37.5px)] flex-col justify-between gap-[20px] p-[0_15px_15px_15px] !pt-0">
        <div className="tablet-small:justify-between tablet-small:flex-col tablet-small:max-w-[370px] tablet-small:pt-[85px] flex w-full max-w-full shrink-0 flex-row-reverse justify-between pt-[58px]">
          <ApartmentInfo
            flat={flat}
            hideButton={true}
            className="tablet:w-full mobile:w-[250px] small-mobile:w-[200px] pr-[67px]"
          />
          {/* Где-то тут svg с выбором этажа */}
          <SelectBuilding />
        </div>
        <div className="desktop:w-[690px] tablet-small:h-[unset] tablet-small:w-[calc(100vw-231px)] mobile:m-0 relative m-auto h-full w-full">
          <Image
            src={flat?.image ?? floorImage.src}
            fill
            sizes="100%"
            alt="Apartment image"
            className="tablet-small:object-top object-contain object-center"
          />
        </div>
        <div className="desktop:flex hidden h-[calc(100dvh-150px)] flex-col justify-between">
          {/* Переключение этажа */}
        </div>
      </div>
    </HeaderLayout>
  )
}
