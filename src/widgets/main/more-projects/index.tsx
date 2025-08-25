import { motion } from 'framer-motion'
import { Info } from '@/shared/info'
import Image from 'next/image'
import moreProjectsImage from '../../../../public/images/projects/more-projects.webp'

export const MoreProjects = () => {
  return (
    <motion.div
      key="more-projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="absolute inset-0 z-20"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.8, ease: 'easeInOut' },
        }}
      >
        <Info />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: 0.8, ease: 'easeInOut' },
        }}
        className="absolute top-0 left-0 h-full w-1/2"
      >
        <Image
          src={moreProjectsImage.src}
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  )
}
