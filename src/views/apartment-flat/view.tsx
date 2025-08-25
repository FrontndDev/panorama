'use client'

import { ApartmentInfo } from '@/shared/apartment-info'
import { ApartmentMenu } from '@/widgets/main/apartment/menu'
import Image from 'next/image'
import { Badge } from '@/shared/ui/badge'
import { HeaderLayout } from '@/widgets/layouts/header'
import { Flat } from '@/shared/api/types'
import apartmentImage from '../../../public/images/apartment-item.png'

interface ApartmentFlatPageProps {
  flat: Flat | null
  projectId: string
  flatId: string
}

export const ApartmentFlatPage = ({
  flat,
  projectId,
}: ApartmentFlatPageProps) => {
  return (
    <HeaderLayout project_id={projectId}>
      <div className="desktop:h-[calc(100%-60px)] desktop:px-[45px] desktop:pb-[42px] tablet-small:flex-row tablet-small:h-[calc(100%-60px)] tablet-small:gap-[30px] small-mobile:p-[0_20px_20px_20px] flex h-[calc(100%-37.5px)] flex-col justify-between gap-[20px] p-[0_15px_15px_15px] !pt-0">
        <div className="tablet-small:justify-start tablet-small:flex-col tablet-small:max-w-[303px] tablet-small:pt-[85px] flex w-full max-w-full shrink-0 flex-row-reverse justify-between pt-[58px]">
          <ApartmentInfo
            flat={flat}
            className="tablet:w-full mobile:w-[250px] small-mobile:w-[200px]"
          />
          <div className="mobile:flex desktop:hidden tablet-small:mt-auto tablet-small:justify-[unset] tablet-small:justify-end tablet-small:gap-[40px] flex flex-col gap-[20px]">
            <Badge
              className="desktop:mt-[47px] tablet:w-[200px] tablet:py-[12.25px] small-mobile:w-[150px] small-mobile:py-[10px] w-[100px] py-[9px]"
              label="promo info"
            />
            <ApartmentMenu className="items-start !border-r-0 border-l-[0.5px]" />
          </div>
        </div>
        <div className="desktop:mt-0 desktop:w-[604px] tablet-small:h-[unset] tablet-small:w-[calc(100vw-231px)] mobile:m-0 relative m-auto !mt-[10px] h-full w-full">
          <Image
            src={flat?.image ?? apartmentImage.src}
            fill
            sizes="100%"
            alt="Apartment image"
            className="tablet-small:object-top object-contain object-center"
          />
        </div>
        <div className="desktop:flex hidden h-[calc(100dvh-100px)] flex-col justify-between">
          <Badge
            className="mt-[47px] w-[200px] py-[12.25px]"
            label="promo info"
          />
          <ApartmentMenu />
        </div>
      </div>
    </HeaderLayout>
  )
}
