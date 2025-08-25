import { ApartmentsSelectionPageClient } from '@/views/apartments-selection/view'
import { Building } from '@/shared/api/types'

interface PageProps {
  params: Promise<{
    project_id: string
  }>
}

async function getBuildingsData(project_id: string): Promise<Building[]> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    const response = await fetch(`${apiUrl}/api/${project_id}/buildings`, {
      // Отключаем кеширование для получения свежих данных
      cache: 'no-store',
      // Альтернативно можно использовать revalidate для кеширования на определенное время
      // next: { revalidate: 60 } // кеш на 60 секунд
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.log(error)
    console.error('Ошибка при получении данных о зданиях:', error)
    // Возвращаем пустой массив в случае ошибки
    return []
  }
}

export default async function ApartmentsSelectionPage({ params }: PageProps) {
  const { project_id } = await params
  const buildings = await getBuildingsData(project_id)

  return (
    <ApartmentsSelectionPageClient
      buildings={buildings}
      project_id={project_id}
    />
  )
}
