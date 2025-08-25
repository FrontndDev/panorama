import React from 'react'
import MuiSlider from '@mui/material/Slider'

function valuetext(value: number) {
  return `${value}`
}

interface SliderProps {
  label: string
  onValueChange?: (value: string) => void
  value?: string
  min?: number
  max?: number
}

export const Slider = ({
  label,
  onValueChange,
  value,
  min = 1,
  max = 100,
}: SliderProps) => {
  // Парсим значение из строки формата "min-max" или используем дефолтные значения
  const parseValue = (val?: string): number[] => {
    if (!val) return [min, max]

    if (val.includes('-')) {
      const [minVal, maxVal] = val.split('-').map(Number)
      return [minVal || min, maxVal || max]
    }

    // Если передано одно значение, используем его как максимум
    const numVal = Number(val)
    return [min, isNaN(numVal) ? max : numVal]
  }

  const [sliderValue, setSliderValue] = React.useState<number[]>(
    parseValue(value),
  )

  // Обновляем состояние при изменении пропса value
  React.useEffect(() => {
    setSliderValue(parseValue(value))
  }, [value, min, max])

  const handleChange = (event: Event, newValue: number | number[]) => {
    const arrayValue = newValue as number[]
    setSliderValue(arrayValue)

    // Формируем строку в формате "min-max" для API
    if (onValueChange) {
      const formattedValue = `${arrayValue[0]}-${arrayValue[1]}`
      onValueChange(formattedValue)
    }
  }

  return (
    <div>
      <div className="pb-[4px] text-[10px] text-black uppercase">{label}</div>
      <div className="flex">
        {sliderValue.map((i, idx) => (
          <div
            className={`border-primary flex items-center justify-center border-[0.5px] ${idx ? 'rounded-tr-[12px] rounded-br-[12px]' : 'rounded-tl-[12px] rounded-bl-[12px]'} text-primary h-[40px] w-[144px] text-[12px]`}
            key={idx}
          >
            {i}
          </div>
        ))}
      </div>
      <MuiSlider
        sx={{
          color: 'var(--color-primary)',
          height: 8,
          padding: '7px 0',
          '& .MuiSlider-thumb[data-index="0"]': {
            borderColor: 'var(--color-gray-300)',
          },
          '& .MuiSlider-thumb[data-index="1"]::before': {
            width: 10,
            height: 10,
            backgroundColor: 'var(--color-primary)',
          },
          '& .MuiSlider-thumb': {
            height: 20,
            width: 20,
            backgroundColor: '#fff',
            border: '2px solid currentColor',
            boxShadow: 'unset !important;',
            '&:hover': {
              boxShadow: '0 0 0 4px rgba(0, 0, 0, 0.16) !important',
            },
          },
          '& .MuiSlider-track': {
            height: 2,
          },
          '& .MuiSlider-rail': {
            height: 2,
            opacity: 1,
            backgroundColor: 'var(--color-secondary-light)',
          },
        }}
        value={sliderValue}
        onChange={handleChange}
        valueLabelDisplay="auto"
        getAriaValueText={valuetext}
        min={min}
        max={max}
      />
    </div>
  )
}
