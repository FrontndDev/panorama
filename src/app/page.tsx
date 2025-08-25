import { MainPageClient } from '@/views/main/view'
import { getProjectsData } from '@/shared/api/requests/getProjects'

export default async function HomePage() {
  const projects = await getProjectsData()

  return <MainPageClient projects={projects} />
}
