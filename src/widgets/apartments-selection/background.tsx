'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowIcon } from '@/shared/ui/icons/arrow-icon'
import { Building } from '@/shared/api/types'
import { TransitionBlock } from '@/features/transition-block'
import { AnimatePresence } from 'motion/react'

interface ApartmentsSelectionBackgroundProps {
  buildings: Building[]
  projectId: string
}

export const ApartmentsSelectionBackground = ({
  buildings,
  projectId,
}: ApartmentsSelectionBackgroundProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tooltip, setTooltip] = useState({
    id: 0,
    visible: false,
    title: '',
    description: '',
    x: 0,
    y: 0,
  })
  const [loading, setLoading] = useState(true)

  const router = useRouter()

  useEffect(() => {
    console.log('building', buildings)
  }, [buildings])

  useEffect(() => {
    fetch('/svg/apartments-selection-bg.svg')
      .then((res) => res.text())
      .then((svgText) => {
        if (containerRef.current) {
          containerRef.current.innerHTML = svgText

          const paths = containerRef.current.querySelectorAll('path')

          paths.forEach((path, index) => {
            const building = buildings[index]
            if (!building) return

            const originalFill = path.getAttribute('fill') || 'transparent'
            const originalOpacity = path.getAttribute('fill-opacity') || '1'
            const originalStroke = path.getAttribute('stroke')
            const originalStrokeWidth = path.getAttribute('stroke-width')

            path.style.cursor = 'pointer'

            path.addEventListener('mouseenter', (e) => {
              path.setAttribute('stroke-width', '2')
              path.setAttribute('fill', '#F8F2F0')
              path.setAttribute('fill-opacity', '.3')

              const rect = (e.target as Element).getBoundingClientRect()

              let offsetX = 0
              if (index === 0) offsetX = 45
              if (index === 2) offsetX = -60

              setTooltip({
                id: index + 1,
                title: building.title,
                description: `${building.count_flats_free} КВАРТИР / ${building.area_min ?? 0}-${building.area_max ?? 0} м2`,
                visible: true,
                x: rect.left + rect.width / 2 + offsetX,
                y: rect.top,
              })
            })

            path.addEventListener('mouseleave', () => {
              path.setAttribute('fill', originalFill)
              path.setAttribute('fill-opacity', originalOpacity)

              if (originalStroke !== null) {
                path.setAttribute('stroke', originalStroke)
              } else {
                path.removeAttribute('stroke')
              }

              if (originalStrokeWidth !== null) {
                path.setAttribute('stroke-width', originalStrokeWidth)
              } else {
                path.removeAttribute('stroke-width')
              }

              setTooltip((prev) => ({ ...prev, visible: false }))
            })

            path.addEventListener('click', () => {
              router.push(
                `/floors-selection/${projectId}?building_id=${building.id}`,
              )
            })
          })

          setLoading(false)
        }
      })
      .catch(() => setLoading(false))
  }, [buildings, projectId, router])

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <AnimatePresence>
        {loading && <TransitionBlock initialY={'0'} />}
      </AnimatePresence>

      <div
        ref={containerRef}
        style={{ opacity: loading ? 0.2 : 1, transition: 'opacity 0.3s' }}
      />

      {tooltip.visible && (
        <div
          className="text-primary-dark pointer-events-none z-10 flex h-[109px] w-[196px] flex-col items-center rounded-[12px] bg-[#F8F2F0CC] p-[14px_24px]"
          style={{
            position: 'fixed',
            top: tooltip.y - 28.5,
            left: tooltip.x,
            transform: 'translate(-50%, -100%)',
            backdropFilter: 'blur(4px)',
          }}
        >
          <div className="text-[16px]">{tooltip.title}</div>
          <div className="pt-[10px] text-[12px]">{tooltip.description}</div>
          <div className="mt-[12px] flex h-[24px] w-[24px] items-center justify-center">
            <ArrowIcon />
          </div>
        </div>
      )}
    </div>
  )
}
