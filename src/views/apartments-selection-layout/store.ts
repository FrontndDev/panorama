import { create } from 'zustand/index'

interface ApartmentsSelectionLayoutProps {
  selectedFloor: number
}

export const useApartmentsSelectionLayoutStore =
  create<ApartmentsSelectionLayoutProps>(() => ({
    selectedFloor: 1,
  }))
