import { Button } from '@/shared/ui/button'
import { useApartmentsStore } from '@/views/parameters-list'
import { useEffect } from 'react'

interface AdditionalParametersProps {
  onFilterChange?: (filterType: string, filterValue: string) => void
  activeFilters?: Record<string, string>
}

export const AdditionalParameters = ({
  onFilterChange,
  activeFilters = {},
}: AdditionalParametersProps) => {
  const {
    parameters,
    selectedParameters,
    setSelectedParameters,
    syncFromUrlParams,
    getUrlParams,
  } = useApartmentsStore()

  // Синхронизация store с URL параметрами при изменении activeFilters
  useEffect(() => {
    syncFromUrlParams(activeFilters)
  }, [activeFilters, syncFromUrlParams])

  // Обработчик клика по параметру
  const handleParameterClick = (paramValue: number) => {
    setSelectedParameters(paramValue)

    // Если передан колбэк onFilterChange, используем его для обновления URL
    if (onFilterChange) {
      // Получаем обновленные параметры из store после изменения
      setTimeout(() => {
        const urlParams = getUrlParams()
        if (urlParams.statuses) {
          onFilterChange('statuses', urlParams.statuses)
        } else {
          onFilterChange('statuses', '')
        }
      }, 0)
    }
  }

  return (
    <div className="flex flex-col gap-[18px]">
      <h2 className="tablet-small:text-[16px] small-mobile:text-[14px] text-[12px] text-black uppercase">
        дополнительные параметры
      </h2>
      <div className="flex flex-wrap gap-x-[16px] gap-y-[12px]">
        {parameters.map((i) => (
          <Button
            variant={selectedParameters.includes(i) ? 'primary' : 'bordered'}
            key={i}
            onClick={() => handleParameterClick(i)}
          >
            Параметр {i}
          </Button>
        ))}
      </div>
    </div>
  )
}
