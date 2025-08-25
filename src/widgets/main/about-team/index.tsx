import { motion } from 'framer-motion'
import { Info } from '@/shared/info'
import Image from 'next/image'
import aboutTeamImage from '../../../../public/images/about-team.webp'

export const AboutTeam = () => {
  return (
    <motion.div
      key="about-team"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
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
          src={aboutTeamImage.src}
          alt=""
          fill
          sizes="50vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  )
}
