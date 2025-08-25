import { Flat } from '@/shared/api/types'
import { FloorDetailPageClient } from '@/views/floor-detail'

interface PageProps {
  params: Promise<{
    project_id: string
    floor_number: string
  }>
}

async function getFloorData(
  project_id: string,
  floor_number: string,
): Promise<Flat[] | null> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    // Создаем URL с query параметрами
    console.log('floor_number', floor_number)
    const url = new URL(
      `${apiUrl}/api/${project_id}/flats?floors=${floor_number}`,
    )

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
    return null
  }
}

export default async function Page({ params }: PageProps) {
  const { project_id, floor_number } = await params

  const floor = await getFloorData(project_id, floor_number)

  // const res = await fetch(`https://api.example.com/apartments/${uuid}`)
  // const apartmentData = await res.json()

  return (
    <FloorDetailPageClient
      floor={floor}
      project_id={project_id}
      floor_number={floor_number}
    />
  )
}
