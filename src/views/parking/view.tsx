'use client'

import { HeaderLayout } from '@/widgets/layouts/header'
import { ParkingHeader } from '@/widgets/parking/header'
import { ParkingContent } from '@/widgets/parking/content'
import { ParkingFooter } from '@/widgets/parking/footer'
import { Project } from '@/shared/api/types'

interface ParkingPageClientProps {
  projects: Project[]
}

export const ParkingPageClient = ({ projects }: ParkingPageClientProps) => {
  if (!projects.length) {
    return <div>Нет данных по парковке</div>
  }

  return (
    <HeaderLayout project_id={String(projects[0].id)}>
      <div className="desktop:p-[0_44px] tablet-small:p-[0_34px] small-mobile:p-[0_20px] desktop-small:!pt-[56px] tablet-small:!pt-[36px] m-auto flex w-full max-w-[1043px] flex-col items-center p-[0_20px] !pt-[20px]">
        <ParkingHeader />
        <ParkingContent />
        <ParkingFooter />
      </div>
    </HeaderLayout>
  )
}
