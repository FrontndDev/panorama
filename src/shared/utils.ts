import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { createNanoEvents } from 'nanoevents'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const emitter = createNanoEvents<any>()
