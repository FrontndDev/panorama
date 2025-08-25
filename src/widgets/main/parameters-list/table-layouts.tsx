import { LayerCard } from '@/features/layer-card'
// import { useApartmentsStore } from '@/views/parameters-list'
import { Flat } from '@/shared/api/types'
import { useRouter } from 'next/navigation'

interface TableParametersProps {
  flats: Flat[]
  project_id: string
}

export const TableLayouts = ({ flats, project_id }: TableParametersProps) => {
  const router = useRouter()

  const goToFlat = (flat: Flat) => {
    router.push(`/flat/${project_id}/${flat.id}`)
  }

  return (
    <div className="grid h-[calc(100vh-180.5px)] auto-rows-max grid-cols-3 gap-[24px] overflow-y-auto p-[10px]">
      {flats.map((i) => (
        <LayerCard key={i.id} card={i} onClick={() => goToFlat(i)} />
      ))}
    </div>
  )
}
