import { create } from 'zustand/index'

interface ApartmentsState {
  sections: number[]
  selectedSections: number[]
  bedrooms: number[]
  selectedBedrooms: number[]
  parameters: number[]
  selectedParameters: number[]

  setSelectedParameters: (v: number) => void
  setSelectedSections: (v: number) => void
  setSelectedBedrooms: (v: number) => void

  // Новые методы для синхронизации с URL
  syncFromUrlParams: (searchParams: Record<string, string>) => void
  getUrlParams: () => Record<string, string>
}

export const useApartmentsStore = create<ApartmentsState>((set, get) => ({
  sections: [1, 2, 3],
  selectedSections: [],
  bedrooms: [1, 2, 3, 5, 5],
  selectedBedrooms: [],
  parameters: [1, 2, 3, 4, 5, 6, 7, 8],
  selectedParameters: [],

  setSelectedParameters: (v: number) => {
    set((state) => ({
      selectedParameters: state.selectedParameters.includes(v)
        ? state.selectedParameters.filter((i) => i !== v)
        : [...state.selectedParameters, v],
    }))
  },

  setSelectedSections: (v: number) => {
    set((state) => ({
      selectedSections: state.selectedSections.includes(v)
        ? state.selectedSections.filter((i) => i !== v)
        : [...state.selectedSections, v],
    }))
  },

  setSelectedBedrooms: (v: number) => {
    set((state) => ({
      selectedBedrooms: state.selectedBedrooms.includes(v)
        ? state.selectedBedrooms.filter((i) => i !== v)
        : [...state.selectedBedrooms, v],
    }))
  },

  // Синхронизация состояния store с URL параметрами
  syncFromUrlParams: (searchParams: Record<string, string>) => {
    set((state) => {
      const newState = { ...state }

      // Синхронизация buildings (sections)
      if (searchParams.buildings) {
        const buildings = searchParams.buildings
          .split(',')
          .map(Number)
          .filter(Boolean)
        newState.selectedSections = buildings
      } else {
        newState.selectedSections = []
      }

      // Синхронизация bedrooms
      if (searchParams.bedrooms) {
        const bedrooms = searchParams.bedrooms
          .split(',')
          .map(Number)
          .filter(Boolean)
        newState.selectedBedrooms = bedrooms
      } else {
        newState.selectedBedrooms = []
      }

      // Синхронизация statuses (parameters)
      if (searchParams.statuses) {
        const statuses = searchParams.statuses
          .split(',')
          .map(Number)
          .filter(Boolean)
        newState.selectedParameters = statuses
      } else {
        newState.selectedParameters = []
      }

      return newState
    })
  },

  // Получение URL параметров из состояния store
  getUrlParams: () => {
    const state = get()
    const params: Record<string, string> = {}

    if (state.selectedSections.length > 0) {
      params.buildings = state.selectedSections.join(',')
    }

    if (state.selectedBedrooms.length > 0) {
      params.bedrooms = state.selectedBedrooms.join(',')
    }

    if (state.selectedParameters.length > 0) {
      params.statuses = state.selectedParameters.join(',')
    }

    return params
  },
}))
