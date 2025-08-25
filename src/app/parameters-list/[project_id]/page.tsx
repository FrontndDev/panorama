import { Flat } from '@/shared/api/types'
import { ParametersListPageClient } from '@/views/parameters-list/view'

interface PageProps {
  params: Promise<{
    project_id: string
  }>
  searchParams: Promise<{
    floor_id?: string
    floors?: string
    statuses?: string
    buildings?: string
    bedrooms?: string
    price?: string
    area?: string
  }>
}

async function getFlatsData(
  project_id: string,
  filters?: Record<string, string>,
): Promise<Flat[]> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    // Создаем URL с query параметрами
    const url = new URL(`${apiUrl}/api/${project_id}/flats`)

    // Добавляем фильтры как query параметры
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          url.searchParams.append(key, value)
        }
      })
    }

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
    console.error('Ошибка при получении данных о квартирах:', error)
    // Возвращаем пустой массив в случае ошибки
    return []
  }
}

export default async function ParametersListPage({
  params,
  searchParams,
}: PageProps) {
  const { project_id } = await params
  const filters = await searchParams

  // Фильтруем undefined значения
  const cleanFilters = Object.fromEntries(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    Object.entries(filters).filter(([_, value]) => value !== undefined),
  ) as Record<string, string>

  const flats = await getFlatsData(project_id, cleanFilters)

  return (
    <ParametersListPageClient
      flats={flats}
      project_id={project_id}
      searchParams={cleanFilters}
    />
  )
}
