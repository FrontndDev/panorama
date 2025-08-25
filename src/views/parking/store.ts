import { create } from 'zustand/index'

interface ParkingState {
  parking: []
  sections: number[]
  selectedSection: number

  setSelectedSection: (v: number) => void
}

export const useParkingStore = create<ParkingState>((set) => ({
  parking: [],
  sections: [1, 2, 3],
  selectedSection: 1,

  setSelectedSection: (v: number) => {
    set(() => ({
      selectedSection: v,
    }))
  },
}))
