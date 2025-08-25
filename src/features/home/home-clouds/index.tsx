'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import cloudLeftSmallImage from '../../../../public/images/home/clouds-left-small.webp'
import cloudLeftBigImage from '../../../../public/images/home/clouds-left-big.webp'
import cloudRightSmallImage from '../../../../public/images/home/clouds-right-small.webp'
import cloudRightBigImage from '../../../../public/images/home/clouds-right-big.webp'

export const HomeClouds = () => {
  return (
    <>
      <motion.div
        className="absolute top-[23px] left-0 z-10 h-[251px]"
        initial={{ x: 0 }}
        animate={{ x: '-100vw' }} // смещаем влево на 300px (подстрой под нужный эффект)
        transition={{
          duration: 1.5,
          ease: 'easeInOut',
        }}
      >
        <Image
          src={cloudLeftSmallImage.src}
          alt=""
          width={271}
          height={251}
          className="h-[251px]"
        />
      </motion.div>

      <motion.div
        className="absolute top-[138px] left-0 z-10 h-[464px]"
        initial={{ x: 0 }}
        animate={{ x: '-100vw' }} // сдвиг влево для большого облака
        transition={{
          duration: 1.5,
          ease: 'easeInOut',
        }}
      >
        <Image
          src={cloudLeftBigImage.src}
          alt=""
          width={642}
          height={464}
          className="h-[464px]"
        />
      </motion.div>

      <motion.div
        className="absolute top-[83px] right-[64px] z-10 h-[240px]"
        initial={{ x: 0 }}
        animate={{ x: '100vw' }} // смещаем вправо на 300px
        transition={{
          duration: 1.5,
          ease: 'easeInOut',
        }}
      >
        <Image
          src={cloudRightSmallImage.src}
          alt=""
          width={429}
          height={240}
          className="h-[240px]"
        />
      </motion.div>

      <motion.div
        className="absolute top-[83px] right-0 z-10 h-[574px]"
        initial={{ x: 0 }}
        animate={{ x: '100vw' }} // сдвиг вправо для большого облака
        transition={{
          duration: 1.5,
          ease: 'easeInOut',
        }}
      >
        <Image
          priority
          src={cloudRightBigImage.src}
          alt=""
          width={576}
          height={574}
          className="h-[574px]"
        />
      </motion.div>
    </>
  )
}
