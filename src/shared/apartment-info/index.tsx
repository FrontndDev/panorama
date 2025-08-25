import { Button } from '@/shared/ui/button'
import { useMainStore } from '@/views/main'
import { Flat } from '@/shared/api/types'

interface ApartmentInfoProps {
  flat: Flat | null
  hideButton?: boolean
  className?: string
}

export const ApartmentInfo = ({
  flat,
  className,
  hideButton = false,
}: ApartmentInfoProps) => {
  const { toggleShowPersonalConsultationModal } = useMainStore()

  const justifyBetween = 'flex items-center justify-between'

  return (
    <div
      className={`tablet-small:gap-[48px] small-mobile:gap-[18px] flex flex-col gap-[10px] ${className}`}
    >
      <div className="text-primary-dark tablet-small:text-[16px] tablet-small:gap-[12px] mobile:text-[12px] flex flex-col gap-[6px] text-[10px]">
        <div className="tablet-small:gap-[12px] flex flex-col gap-[6px]">
          <div className={justifyBetween}>
            <div>{flat?.building_title}</div>
            <div className="text-gray-600">№{flat?.id}</div>
          </div>
          <div
            className={`${justifyBetween} border-primary-dark tablet-small:pb-[12px] border-b-[0.5px] pb-[6px]`}
          >
            <div>
              {flat?.floor_number} этаж - {flat?.bedrooms_count ?? 0} спальни
            </div>
            <div>{flat?.area_m2}М2</div>
          </div>
        </div>
        <div className="tablet-small:pb-[12px] tablet-small:gap-[12px] flex flex-col gap-[6px] border-b-[0.5px] pb-[6px]">
          <div className={justifyBetween}>
            <div className="tablet-small:text-[10px] text-[8px]">Стоимость</div>
            <div>{flat?.final_price}</div>
          </div>
          <div className={`${justifyBetween} border-primary-dark`}>
            <div className="tablet-small:text-[10px] text-[8px]">
              Стоимость м2
            </div>
            <div>349 250</div>
          </div>
        </div>
        <div className="tablet-small:gap-[12px] flex flex-col gap-[6px]">
          <div className={justifyBetween}>
            <div className="tablet-small:text-[10px] text-[8px]">комнат</div>
            <div>5</div>
          </div>
          <div className={justifyBetween}>
            <div className="tablet-small:text-[10px] text-[8px]">спальни</div>
            <div>{flat?.bedrooms_count ?? 0}</div>
          </div>
          <div className={justifyBetween}>
            <div className="tablet-small:text-[10px] text-[8px]">санузлы</div>
            <div>2</div>
          </div>
          <div className={justifyBetween}>
            <div className="tablet-small:text-[10px] text-[8px]">этаж</div>
            <div>{flat?.floor_number}</div>
          </div>
        </div>
      </div>

      {!hideButton && (
        <Button
          className="tablet:w-[200px] small-mobile:w-[150px] small-mobile:ml-0 ml-auto w-[137px]"
          variant="primary"
          onClick={() => toggleShowPersonalConsultationModal()}
        >
          Забронировать
        </Button>
      )}
    </div>
  )
}
