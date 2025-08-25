import React from 'react'

interface CustomNavigationProps {
  prevRef: React.RefObject<HTMLDivElement | null>
  nextRef: React.RefObject<HTMLDivElement | null>
  activeIndex: number
  slidesLength: number
}

export const CustomNavigation = ({
  prevRef,
  nextRef,
  activeIndex,
  slidesLength,
}: CustomNavigationProps) => {
  const isFirst = activeIndex === 0
  const isLast = activeIndex === slidesLength - 1

  return (
    <>
      <div
        ref={prevRef}
        className={`absolute top-[50%] left-[44px] z-[11] flex h-[84px] w-[84px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
          isFirst
            ? 'pointer-events-none border-gray-500 opacity-50'
            : 'border-[var(--color-secondary-light)]'
        }`}
      >
        {/* SVG стрелка влево */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="28"
          viewBox="0 0 21 28"
          fill="none"
        >
          <path
            d="M19.9999 1L2 14L20 27"
            stroke="#F8F2F0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div
        ref={nextRef}
        className={`absolute top-[50%] right-[44px] z-[11] flex h-[84px] w-[84px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
          isLast
            ? 'pointer-events-none border-gray-500 opacity-50'
            : 'border-[var(--color-secondary-light)]'
        }`}
      >
        {/* SVG стрелка вправо */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="21"
          height="28"
          viewBox="0 0 21 28"
          fill="none"
        >
          <path
            d="M1.00007 1L19 14L1 27"
            stroke="#F8F2F0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  )
}
