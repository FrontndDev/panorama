import { ApartmentFlatPage } from '@/views/apartment-flat'
import { Flat } from '@/shared/api/types'

interface PageProps {
  params: Promise<{
    project_id: string
    flat_id: string
  }>
}

async function getFlatData(
  project_id: string,
  flat_id: string,
): Promise<Flat | null> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    // Создаем URL с query параметрами
    const url = new URL(`${apiUrl}/api/${project_id}/flat/${flat_id}`)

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
  const { project_id, flat_id } = await params

  const flat = await getFlatData(project_id, flat_id)

  // const res = await fetch(`https://api.example.com/apartments/${uuid}`)
  // const apartmentData = await res.json()

  return (
    <ApartmentFlatPage flat={flat} projectId={project_id} flatId={flat_id} />
  )
}
