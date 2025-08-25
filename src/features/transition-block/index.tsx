import Image from 'next/image'
import transitionBg from '../../../public/images/transition/transition.webp'
import transitionLogo from '../../../public/images/transition/transition-logo.webp'
import { motion } from 'framer-motion'

export const TransitionBlock = ({
  initialY = '100%',
  animateY = '0%',
  exitY = '-100%',
  duration = 0.4,
  z = '30',
}: {
  initialY?: string
  animateY?: string
  exitY?: string
  duration?: number
  z?: string
}) => {
  return (
    <motion.div
      initial={{ y: initialY }}
      animate={{ y: animateY }}
      exit={{ y: exitY }}
      transition={{ duration, ease: 'easeInOut' }}
      className={`fixed inset-0 z-${z} flex items-center justify-center`}
    >
      <Image
        priority
        src={transitionBg.src}
        fill
        alt=""
        className="object-cover"
      />

      <Image
        src={transitionLogo.src}
        alt=""
        width="303"
        height="112"
        className="tablet-small:h-[112px] tablet-small:w-[303px] mobile:h-[80px] mobile:w-[220px] relative z-1 h-[65px] w-[185px]"
      />
    </motion.div>
  )
}
