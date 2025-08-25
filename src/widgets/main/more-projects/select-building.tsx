import { motion } from 'motion/react'
import Image from 'next/image'
import selectBuildingBg from '../../../../public/images/projects/select-building-bg.webp'
import { PlusButton } from '@/features/plus-button'
import { Project } from '@/shared/api/types'

interface SelectBuildingProps {
  projects: Project[]
}

export const SelectBuilding = ({ projects }: SelectBuildingProps) => {
  const positions = [
    'desktop:left-[6.5vw] top-[34.8dvh] left-[94px]',
    'desktop:left-[48.5vw] top-[23.7dvh] left-[698px]',
  ]

  return (
    <motion.div
      key="select-building"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute inset-0 z-1"
    >
      <div className="absolute top-0 left-0 h-[100dvh] w-full min-w-[1440px]">
        <Image
          src={selectBuildingBg.src}
          alt=""
          fill
          sizes="100%"
          className="aspect-[16/9] h-[100dvh] w-full"
        />
      </div>

      {projects.map((project, idx) => (
        <PlusButton
          key={project.id}
          className={`absolute z-1 ${positions[idx]}`}
          project={project}
        />
      ))}
    </motion.div>
  )
}
