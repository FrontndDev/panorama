'use client'

import { ApartmentsSelectionBackground } from '@/widgets/apartments-selection/background'
import { Building } from '@/shared/api/types'
import { Header } from '@/widgets/nav/header'
import { useRedirectIfMobile } from '@/shared/libs/router/useRedirectIfMobile'

interface ApartmentsSelectionPageClientProps {
  buildings: Building[]
  project_id: string
}

export const ApartmentsSelectionPageClient = ({
  buildings,
  project_id,
}: ApartmentsSelectionPageClientProps) => {
  useRedirectIfMobile(project_id)

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <Header project_id={project_id} />

      <ApartmentsSelectionBackground
        buildings={buildings}
        projectId={project_id}
      />
    </div>
  )
}
