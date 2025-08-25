import { HeaderSecond } from '@/widgets/nav/header-second'
import { ReactNode } from 'react'

interface HeaderLayoutProps {
  children: ReactNode
  project_id: string
}

export const HeaderLayout = ({ children, project_id }: HeaderLayoutProps) => {
  return (
    <div className="relative h-screen w-screen">
      <HeaderSecond project_id={project_id} />
      {children}
    </div>
  )
}
