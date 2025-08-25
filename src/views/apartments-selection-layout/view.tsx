import { HeaderLayout } from '@/widgets/layouts/header'
import { GeneralLayout } from '@/features/apartments-selection-layout/general-layout'
import { SelectFloor } from '@/features/apartments-selection-layout/select-floor'

interface ApartmentsSelectionLayoutPageProps {
  project_id: string
}

export const ApartmentsSelectionLayoutPage = ({
  project_id,
}: ApartmentsSelectionLayoutPageProps) => {
  return (
    <HeaderLayout project_id={project_id}>
      <div className="p-[85px_44px_40px]">
        <div>
          <GeneralLayout />
        </div>
        <div>
          <SelectFloor />
        </div>
      </div>
    </HeaderLayout>
  )
}
