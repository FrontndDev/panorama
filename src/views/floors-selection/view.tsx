'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Floor } from '@/shared/api/types'
import { TransitionBlock } from '@/features/transition-block'
import { AnimatePresence, motion } from 'framer-motion'
import { Header } from '@/widgets/nav/header'

interface FloorsSelectionPageClientProps {
  floors: Floor[]
  project_id: string
  building_id: number
}

export const FloorsSelectionPageClient = ({
  floors,
  project_id,
  building_id,
}: FloorsSelectionPageClientProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)

  const [loading, setLoading] = useState(true) // только для первой загрузки
  const [svgCache, setSvgCache] = useState<Record<number, string>>({})
  const [svgContent, setSvgContent] = useState<string>('')

  const router = useRouter()
  const searchParams = useSearchParams()

  // const isLeft = useMemo(() => building_id === 1, [building_id])
  // const isMiddle = useMemo(() => building_id === 2, [building_id])

  const selectImage = (id: number): string => {
    if (id === 1) return '/svg/apartment-selection-bg-first.svg'
    if (id === 2) return '/svg/apartment-selection-bg-second.svg'
    return '/svg/apartment-selection-bg-third.svg'
  }

  const loadSvg = async (path: string, scale: number) => {
    const res = await fetch(path)
    let svgText = await res.text()
    svgText = svgText
      .replace(/width="[^"]*"/, 'width="100vw"')
      .replace(/height="[^"]*"/, 'height="100dvh"')
      .replace(
        /<svg([^>]+)>/,
        `<svg$1 style="transition: all 0.3s ease; cursor: pointer; transform: scale(${scale}); transform-origin: center;">`,
      )
    return svgText
  }

  // первая загрузка + префетч остальных svg
  useLayoutEffect(() => {
    const scale = window.innerWidth > 1740 ? 1.5 : 1.3

    const preloadAll = async () => {
      const ids = [1, 2, 3]
      const result: Record<number, string> = {}
      for (const id of ids) {
        result[id] = await loadSvg(selectImage(id), scale)
      }
      setSvgCache(result)
      setSvgContent(result[building_id])
      setLoading(false) // снимаем только один раз
    }

    preloadAll().catch(() => setLoading(false))
  }, [])

  // при переключении building_id просто меняем svgContent из кеша
  useLayoutEffect(() => {
    if (svgCache[building_id]) {
      setSvgContent(svgCache[building_id])
    }
  }, [building_id, svgCache])

  // навешивание интерактивностей
  useLayoutEffect(() => {
    if (!svgContent || !containerRef.current) return
    const container = containerRef.current
    container.innerHTML = svgContent

    const rects = container.querySelectorAll('rect')
    rects.forEach((rect) => {
      rect.addEventListener('click', () => {
        console.log('building_id', building_id)
        const dataId = rect.getAttribute('data-id')
        if (dataId) {
          console.log('dataId', +dataId)
          if (building_id > +dataId) {
            setDirection(1) // идем вправо
            console.log('Вправо')
          } else if (building_id < +dataId) {
            setDirection(-1) // идем влево
            console.log('Влево')
          }
          router.push(`/floors-selection/${project_id}?building_id=${dataId}`)
        }
      })
    })

    const paths = container.querySelectorAll('path')
    paths.forEach((path, index) => {
      const originalOpacity = path.getAttribute('fill-opacity') ?? '0.4'
      path.setAttribute('data-original-fill-opacity', originalOpacity)
      path.setAttribute('fill-opacity', '0')

      const enter = () => {
        path.setAttribute(
          'fill-opacity',
          path.getAttribute('data-original-fill-opacity') ?? '0.4',
        )
        path.setAttribute('stroke-width', '2')
        const floor = floors[index]
        if (tooltipRef.current && floor) {
          const rect = path.getBoundingClientRect()
          tooltipRef.current.innerHTML = `
            <div class="flex items-center justify-between w-full">
              <div style="line-height: 1.18;" class="flex flex-col text-center text-[32px] w-[81px] h-[54px]">
                3 <span class="text-[14px]">Квартиры</span>
              </div>
              <div class="flex flex-col gap-[1px] text-right text-[14px]">
                <div>${floor.number} Этаж</div>
                <div>76-101м<span>2</span></div>
              </div>
            </div>
          `
          tooltipRef.current.style.display = 'block'
          tooltipRef.current.style.left = `${rect.right + 14}px`
          tooltipRef.current.style.top = `${rect.top + rect.height / 2 - 39}px`
        }
      }
      const leave = () => {
        path.setAttribute('fill-opacity', '0')
        path.removeAttribute('stroke-width')
        if (tooltipRef.current) tooltipRef.current.style.display = 'none'
      }
      const click = () => {
        const floor = floors[index]
        if (floor) {
          const projectId = searchParams.get('project_id') ?? '1'
          router.push(`/floor/${projectId}/${floor.number}`)
        }
      }

      path.addEventListener('mouseenter', enter)
      path.addEventListener('mouseleave', leave)
      path.addEventListener('click', click)
    })
  }, [svgContent, floors, router, project_id, searchParams])

  // 👉 вычисляем направление
  const prevIdRef = useRef(building_id)
  const [direction, setDirection] = useState(1)

  useLayoutEffect(() => {
    console.log(
      `building_id - ${building_id}, prevIdRef.current - ${prevIdRef.current}`,
    )
    if (building_id > prevIdRef.current) {
      setDirection(1) // идем вправо
    } else if (building_id < prevIdRef.current) {
      setDirection(-1) // идем влево
    }
    prevIdRef.current = building_id
  }, [building_id])

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      <Header project_id={project_id} />

      {/* Лоадер только при первой загрузке */}
      <AnimatePresence>
        {loading && <TransitionBlock initialY={'0'} />}
      </AnimatePresence>

      <AnimatePresence custom={direction}>
        {!loading && (
          <motion.div
            key={building_id}
            initial={{ x: direction === -1 ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: direction === -1 ? '-100%' : '100%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="absolute top-0 left-0 h-full w-full"
          >
            <div
              ref={containerRef}
              dangerouslySetInnerHTML={{ __html: svgContent }}
              style={{ width: '100%', height: '100%' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="text-primary-dark pointer-events-none z-40 w-[266px] rounded-[12px] bg-[#F8F2F0CC] p-[12px_24px] whitespace-nowrap"
        ref={tooltipRef}
        style={{
          position: 'fixed',
          display: 'none',
          transition: 'opacity 0.2s',
          backdropFilter: 'blur(4px)',
        }}
      />
    </div>
  )
}
