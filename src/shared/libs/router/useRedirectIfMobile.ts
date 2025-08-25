'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { isMobile } from '@/shared/libs/device/isMobile'
import { routes } from '@/shared/config/routes'

export function useRedirectIfMobile(projectId: string) {
  const router = useRouter()

  useEffect(() => {
    if (isMobile()) {
      router.push(routes.parametersList(projectId))
    }
  }, [projectId, router])
}
