import { ParkingPageClient } from '@/views/parking'
import { getProjectsData } from '@/shared/api/requests/getProjects'

export default async function ParkingPage() {
  const projects = await getProjectsData()

  return <ParkingPageClient projects={projects} />
}
