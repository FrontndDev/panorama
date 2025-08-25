import { ButtonGroup } from '@/shared/ui/button-group'
import { Slider } from '@/shared/ui/slider'

interface MainParametersProps {
  onFilterChange?: (filterType: string, filterValue: string) => void
  activeFilters?: Record<string, string>
}

export const MainParameters = ({
  onFilterChange,
  activeFilters = {},
}: MainParametersProps) => {
  const buildings = [
    {
      label: '1',
      value: '1',
    },
    {
      label: '2',
      value: '2',
    },
    {
      label: '3',
      value: '3',
    },
  ]

  const bedrooms = [
    { label: '1', value: '1' },
    { label: '2', value: '2' },
    { label: '3', value: '3' },
    { label: '4', value: '4' },
    { label: '5', value: '5' },
  ]

  return (
    <div className="tablet-small:gap-[18px] flex flex-col gap-[10px]">
      <h2 className="tablet-small:text-[16px] small-mobile:text-[14px] tablet-small:pb-[10px] text-[12px] text-black uppercase">
        основные параметры
      </h2>
      <ButtonGroup
        label="здания"
        items={buildings}
        onItemClick={(value) => onFilterChange?.('buildings', value)}
        activeValue={activeFilters.buildings}
      />

      <div className="tablet-small:gap-[18px_20px] flex flex-wrap justify-between gap-[10px]">
        <div className="tablet-small:gap-[18px] tablet-small:justify-start flex flex-col justify-between gap-[10px]">
          <ButtonGroup
            label="спальни"
            items={bedrooms}
            onItemClick={(value) => onFilterChange?.('bedrooms', value)}
            activeValue={activeFilters.bedrooms}
          />
          <Slider
            label="этажи"
            onValueChange={(value) => onFilterChange?.('floors', value)}
            value={activeFilters.floors}
            min={1}
            max={25}
          />
        </div>
        <div className="tablet-small:gap-[18px] flex flex-col gap-[10px]">
          <Slider
            label="стоимость млн ₽"
            onValueChange={(value) => onFilterChange?.('price', value)}
            value={activeFilters.price}
            min={1000000}
            max={50000000}
          />
          <Slider
            label="площадь м2"
            onValueChange={(value) => onFilterChange?.('area', value)}
            value={activeFilters.area}
            min={20}
            max={300}
          />
        </div>
      </div>
    </div>
  )
}
