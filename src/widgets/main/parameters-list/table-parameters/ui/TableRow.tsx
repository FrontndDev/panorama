import React, { useState, useRef, useMemo } from 'react'
import Image from 'next/image'
import { Portal } from '@/shared/portal'
import { motion } from 'motion/react'
import { Flat } from '@/shared/api/types'

interface ParametersTableRowProps {
  row: Flat
  onClick: () => void
}

export const ParametersTableRow = ({
  row,
  onClick,
}: ParametersTableRowProps) => {
  const [previewPosition, setPreviewPosition] = useState<{
    top: number
    left: number
  } | null>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const filteredFow = useMemo(() => {
    const { title, floor_number, area_m2, final_price } = row
    return [title, floor_number, area_m2, final_price]
  }, [row])

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    // ставим таймер на 1000 мс
    timerRef.current = setTimeout(() => {
      setPreviewPosition({
        top: rect.top + window.scrollY + rect.height / 2 - 137,
        left: rect.left + window.scrollX + rect.width / 2 - 162,
      })
    }, 500)
  }

  const handleMouseLeave = () => {
    // убираем превью и сбрасываем таймер
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setPreviewPosition(null)
  }

  return (
    <div
      className="hover:bg-primary text-primary-dark border-primary-dark relative flex cursor-pointer items-center justify-between border-b-[1px] py-[13px] pr-[14px] pl-[15px] transition-all hover:text-white"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      {filteredFow.map((value, key) => (
        <div key={`${key}-${row.id}`} className="text-[14px] uppercase">
          {value as string}
        </div>
      ))}

      {previewPosition && row.image && (
        <Portal>
          <motion.div
            className="fixed z-50 h-[347px] w-[254px] rounded-[9px] bg-white object-contain shadow-[0_3.7px_7.4px_2.8px_#00000026]"
            style={{
              top: previewPosition.top,
              left: previewPosition.left,
            }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="relative h-full w-full">
              <Image
                src={row.image}
                fill
                sizes="100%"
                alt=""
                className="w-full object-contain px-[30px] py-[13px]"
              />
            </div>
          </motion.div>
        </Portal>
      )}
    </div>
  )
}
