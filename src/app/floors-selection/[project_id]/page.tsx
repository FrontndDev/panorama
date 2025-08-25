import { FloorsSelectionPageClient } from '@/views/floors-selection'
import { Floor } from '@/shared/api/types'

interface PageProps {
  params: Promise<{
    project_id: string
  }>
  searchParams: Promise<{
    building_id: string
  }>
}

async function getFloorsData(
  project_id: string,
  building_id: string,
): Promise<any> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    const url = new URL(`${apiUrl}/api/${project_id}/floors`)
    url.searchParams.append('building_id', building_id)

    const response = await fetch(url.toString(), {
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
    console.error('Ошибка при получении данных о здании:', error)
    // Возвращаем пустой объект в случае ошибки
    return {}
  }
}

export default async function FloorsSelectionPage({
  params,
  searchParams,
}: PageProps) {
  const { project_id } = await params
  const { building_id } = await searchParams

  const floors: Floor[] = await getFloorsData(project_id, building_id)

  return (
    <FloorsSelectionPageClient
      project_id={project_id}
      floors={floors}
      building_id={+building_id}
    />
  )
}
