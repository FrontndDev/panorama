'use client'

import { MainParameters } from '@/widgets/main/parameters-list/main-parameters'
import { AdditionalParameters } from '@/widgets/main/parameters-list/additional-parameters'
import { TableParameters } from '@/widgets/main/parameters-list/table-parameters'
import { Button } from '@/shared/ui/button'
import { useEffect, useState } from 'react'
import { TableLayouts } from '@/widgets/main/parameters-list/table-layouts'
import { HeaderLayout } from '@/widgets/layouts/header'
import { Flat } from '@/shared/api/types'
import { useRouter, useSearchParams } from 'next/navigation'
import { useApartmentsStore } from '@/views/parameters-list'
import { AnimatePresence } from 'framer-motion'
import { TransitionBlock } from '@/features/transition-block'

interface ParametersListPageClientProps {
  flats: Flat[]
  project_id: string
  searchParams?: Record<string, string>
}

export const ParametersListPageClient = ({
  flats,
  project_id,
  searchParams = {},
}: ParametersListPageClientProps) => {
  const [showStartTransition, setShowStartTransition] = useState<boolean>(true)

  const router = useRouter()
  const currentSearchParams = useSearchParams()
  const { syncFromUrlParams } = useApartmentsStore()

  const tabs = [
    {
      label: 'Список',
      value: 'list',
    },
    {
      label: 'Планировки',
      value: 'layers',
    },
  ]

  const [selectedTab, setSelectedTab] = useState<'list' | 'layers'>('list')

  // Инициализация store при загрузке компонента
  useEffect(() => {
    syncFromUrlParams(searchParams)
  }, [searchParams, syncFromUrlParams])

  // Функция для обновления query параметров
  const updateSearchParams = (key: string, value: string | null) => {
    const params = new URLSearchParams(currentSearchParams.toString())

    if (value === null || value === '') {
      params.delete(key)
    } else {
      params.set(key, value)
    }

    // Обновляем URL с новыми параметрами
    router.push(`/parameters-list/${project_id}?${params.toString()}`)
  }

  // Функция для обработки кликов на кнопки фильтров
  const handleFilterClick = (filterType: string, filterValue: string) => {
    const currentValue = searchParams[filterType]

    // Если значение уже выбрано, убираем его, иначе устанавливаем
    if (currentValue === filterValue) {
      updateSearchParams(filterType, null)
    } else {
      updateSearchParams(filterType, filterValue)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowStartTransition(false)
    }, 200) // длительность TransitionBlock
    return () => clearTimeout(timer)
  }, [])

  if (showStartTransition) {
    return (
      <AnimatePresence>
        {showStartTransition && <TransitionBlock initialY={'0'} />}
      </AnimatePresence>
    )
  }

  return (
    <>
      <AnimatePresence>
        {showStartTransition && <TransitionBlock initialY={'0'} />}
      </AnimatePresence>
      <HeaderLayout project_id={project_id}>
        <div className="desktop:p-[56px_64px_0_44px] tablet-small:flex-row tablet-small:p-[20px_0_20px_20px] flex flex-col justify-between gap-[20px] p-[20px_20px_0_20px]">
          <div className="tablet-small:gap-[28px] tablet-small:pb-[37px] flex w-full max-w-[628px] flex-col gap-[20px] pb-[20px]">
            <MainParameters
              onFilterChange={handleFilterClick}
              activeFilters={searchParams}
            />
            <AdditionalParameters
              onFilterChange={handleFilterClick}
              activeFilters={searchParams}
            />

            <div className="tablet-small:text-[16px] small-mobile:text-[14px] tablet-small:pt-[12px] tablet-small:pb-[10px] mt-auto w-fit border-b-[1px] border-[var(--color-primary)] pt-[8px] pb-[7px] text-[12px] text-[var(--color-primary)] uppercase">
              доступно квартир: {flats.length}
            </div>
          </div>

          <div
            className={`desktop:shrink-0 tablet-small:max-w-[668px] flex w-full flex-col overflow-auto`}
          >
            <div className="tablet-small:pb-[33px] flex items-center justify-center gap-[12px] pb-[20px]">
              {tabs.map((i) => (
                <Button
                  key={i.value}
                  variant={selectedTab === i.value ? 'primary' : 'bordered'}
                  size="small"
                  className="w-[137px]"
                  onClick={() => setSelectedTab(i.value as any)}
                >
                  {i.label}
                </Button>
              ))}
            </div>
            {selectedTab === 'list' && (
              <TableParameters project_id={project_id} flats={flats} />
            )}
            {selectedTab === 'layers' && (
              <TableLayouts project_id={project_id} flats={flats} />
            )}
          </div>
        </div>
      </HeaderLayout>
    </>
  )
}
