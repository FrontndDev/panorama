import { Project } from '@/shared/api/types'

export async function getProjectsData(): Promise<Project[]> {
  try {
    // Используем существующую переменную окружения
    const apiUrl = process.env.NEXT_PUBLIC_API_URL

    if (!apiUrl) {
      throw new Error(
        'NEXT_PUBLIC_API_URL не определена в переменных окружения',
      )
    }

    const response = await fetch(`${apiUrl}/api/projects`, {
      // Отключаем кеширование для получения свежих данных
      // cache: 'no-store',
      // Альтернативно можно использовать revalidate для кеширования на определенное время
      next: { revalidate: 120 }, // кеш на 60 секунд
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
