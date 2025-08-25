import { ParametersTableRow } from '@/widgets/main/parameters-list/table-parameters/ui/TableRow'
import { Flat } from '@/shared/api/types'
import { useRouter } from 'next/navigation'

interface TableParametersProps {
  flats: Flat[]
  project_id: string
}

export const TableParameters = ({
  flats,
  project_id,
}: TableParametersProps) => {
  const router = useRouter()
  // const { apartments } = useApartmentsStore()
  const header = ['секция', 'этаж', 'Площадь м2', 'стоимость ₽']

  const goToFlat = (flat: Flat) => {
    router.push(`/flat/${project_id}/${flat.id}`)
  }

  return (
    <div className="overflow-auto">
      <div className="desktop:w-[unset] min-w-[500px]">
        <div className="flex justify-between pr-[11px]">
          {header.map((i) => (
            <div key={i} className="text-[10px] text-black uppercase">
              {i}
            </div>
          ))}
        </div>

        <div className="tablet-small:pt-[31px] h-[calc(100vh-193px)] overflow-y-auto pt-[17px]">
          {flats.map((i) => (
            <ParametersTableRow
              key={i.id}
              row={i}
              onClick={() => goToFlat(i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
