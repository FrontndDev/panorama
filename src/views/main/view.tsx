'use client'

import dynamic from 'next/dynamic'
import { AnimatePresence } from 'framer-motion'
import { TransitionBlock } from '@/features/transition-block'
import { useMainStore } from './store'
import { Project } from '@/shared/api/types'
import { useEffect, useCallback, useRef, useState } from 'react'
import throttle from 'lodash/throttle'

// Динамические импорты для всех компонентов
const EnvironmentFirst = dynamic(
  () =>
    import('@/widgets/main/environment/environment-first').then((m) => ({
      default: m.EnvironmentFirst,
    })),
  { ssr: true },
)

const EnvironmentThird = dynamic(
  () =>
    import('@/widgets/main/environment/environment-third').then((m) => ({
      default: m.EnvironmentThird,
    })),
  { ssr: true },
)

const InfoFirst = dynamic(
  () =>
    import('@/widgets/main/home/info-first').then((m) => ({
      default: m.InfoFirst,
    })),
  { ssr: true },
)
const InfoSecond = dynamic(
  () =>
    import('@/widgets/main/home/info-second').then((m) => ({
      default: m.InfoSecond,
    })),
  { ssr: true },
)
const EnvironmentSecond = dynamic(
  () =>
    import('@/widgets/main/environment/environment-second').then((m) => ({
      default: m.EnvironmentSecond,
    })),
  { ssr: true },
)
const EnvironmentSlider = dynamic(
  () =>
    import('@/widgets/main/environment/environment-slider').then((m) => ({
      default: m.EnvironmentSlider,
    })),
  { ssr: true },
)

const Parking = dynamic(
  () => import('@/widgets/main/parking').then((m) => ({ default: m.Parking })),
  { ssr: true },
)
const ParkingSlider = dynamic(
  () =>
    import('@/features/parking/slider').then((m) => ({
      default: m.ParkingSlider,
    })),
  { ssr: true },
)

const Footer = dynamic(
  () => import('@/widgets/nav/footer').then((m) => ({ default: m.Footer })),
  { ssr: true },
)
const InfoGallery = dynamic(
  () =>
    import('@/widgets/main/home/info-gallery').then((m) => ({
      default: m.InfoGallery,
    })),
  { ssr: true },
)

interface MainPageClientProps {
  projects: Project[]
}

export const MainPageClient = ({ projects }: MainPageClientProps) => {
  const {
    showFirst,
    showTransition,
    showThird,
    showGallery,
    // showSecondTransition,
    showEnvironmentFirst,
    showEnvironmentThird,
    showEnvironmentSecond,
    showEnvironmentSlider,
    // showLobbySlider,
    // showAboutTeam,
    // showAmenitiesSlider,
    // showThirdTransition,
    showParking,
    showParkingSlider,
    // showMoreProject,
    showSelectBuilding,
    showFooter,
    handleScroll,
    isScrolling,
    toggleInfoFirst,
  } = useMainStore()

  const [showStartTransition, setShowStartTransition] = useState<boolean>(true)

  useEffect(() => {
    toggleInfoFirst(false)
    const timer = setTimeout(() => {
      setShowStartTransition(false)
      toggleInfoFirst(true)
    }, 200) // длительность TransitionBlock
    return () => clearTimeout(timer)
  }, [])

  const lastScrollTimeRef = useRef(0)
  const isScrollingRef = useRef(isScrolling)

  useEffect(() => {
    isScrollingRef.current = isScrolling
  }, [isScrolling])

  const handleWheelScroll = useCallback(
    throttle(
      (e: any) => {
        e.preventDefault()
        if (isScrollingRef.current) return

        const direction = e.deltaY > 0 ? 'down' : 'up'
        console.log('direction', direction)
        handleScroll(direction)
        console.log('isScrolling', isScrollingRef.current)
      },
      1450,
      { leading: true, trailing: false },
    ),
    [handleScroll],
  )

  const handleKeyScroll = useCallback(
    (e: KeyboardEvent) => {
      if (isScrollingRef.current) return

      const currentTime = Date.now()
      if (currentTime - lastScrollTimeRef.current < 200) return

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault()
        lastScrollTimeRef.current = currentTime
        handleScroll('down')
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        lastScrollTimeRef.current = currentTime
        handleScroll('up')
      }
    },
    [handleScroll],
  )

  useEffect(() => {
    const container = document.querySelector('.main-scroll-container')
    if (!container) return

    container.addEventListener('wheel', handleWheelScroll, { passive: false })
    document.addEventListener('keydown', handleKeyScroll)

    return () => {
      container.removeEventListener('wheel', handleWheelScroll)
      document.removeEventListener('keydown', handleKeyScroll)
      handleWheelScroll.cancel()
    }
  }, [handleWheelScroll, handleKeyScroll])

  return (
    <div
      className={`main-scroll-container relative h-screen w-screen overflow-hidden bg-black ${showSelectBuilding ? 'overflow-x-auto' : ''}`}
    >
      <AnimatePresence>
        {showStartTransition && <TransitionBlock initialY={'0'} />}
      </AnimatePresence>
      {!showStartTransition && showFirst && <InfoFirst projects={projects} />}
      <AnimatePresence>{showTransition && <TransitionBlock />}</AnimatePresence>
      <AnimatePresence>
        {showThird && <InfoSecond projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showGallery && <InfoGallery projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showEnvironmentFirst && <EnvironmentFirst projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showEnvironmentThird && <EnvironmentThird projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showEnvironmentSecond && <EnvironmentSecond projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showEnvironmentSlider && <EnvironmentSlider projects={projects} />}
      </AnimatePresence>

      <AnimatePresence>
        {showParking && <Parking projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showParkingSlider && <ParkingSlider projects={projects} />}
      </AnimatePresence>
      <AnimatePresence>
        {showFooter && <Footer projects={projects} />}
      </AnimatePresence>
    </div>
  )
}

export const MainPage = MainPageClient
