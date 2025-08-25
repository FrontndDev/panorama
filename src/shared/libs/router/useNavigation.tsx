'use client'

import { useRouter } from 'next/navigation'
import { routes } from '@/shared/config/routes'
import { isMobile } from '@/shared/libs/device/isMobile'

export function useNavigation() {
  const router = useRouter()

  return {
    goToApartments: (id: string | number) => {
      if (isMobile()) {
        router.push(routes.parametersList(String(id)))
      } else {
        router.push(routes.apartmentsSelection(String(id)))
      }
    },
  }
}
