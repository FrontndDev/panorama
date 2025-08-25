import { create } from 'zustand'

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

interface MainState {
  toggleShowTransition: (value?: boolean) => void
  toggleInfoFirst: (value?: boolean) => void
  showPersonalConsultationModal: boolean
  toggleShowPersonalConsultationModal: (value?: boolean) => void
  showFirst: boolean
  showTransition: boolean
  showThird: boolean
  showGallery: boolean
  showSecondTransition: boolean
  showEnvironmentFirst: boolean
  showEnvironmentSecond: boolean
  showEnvironmentThird: boolean
  showEnvironmentSlider: boolean
  showLobbySlider: boolean
  showAboutTeam: boolean
  showAmenitiesSlider: boolean
  showThirdTransition: boolean
  showParking: boolean
  showParkingSlider: boolean
  showMoreProject: boolean
  showSelectBuilding: boolean
  showFooter: boolean
  setShowEnvironmentSecond: (value: boolean) => void
  setShowTransition: (value: boolean) => void
  setShowThird: (value: boolean) => void
  setShowGallery: (value: boolean) => void
  setShowSecondTransition: (value: boolean) => void
  setShowEnvironmentFirst: (value: boolean) => void
  handleFirstClick: () => void
  handleThirdExitComplete: () => void
  showFirstEnvironment: () => void
  setShowEnvironmentSlider: () => void
  setShowLobbySlider: () => void
  setShowAboutTeam: () => void
  setShowAmenitiesSlider: () => void
  setShowParking: () => void
  setShowParkingSlider: () => void
  setShowMoreProject: () => void
  setShowSelectBuilding: () => void
  setShowFooter: () => void
  currentSection: number
  isScrolling: boolean
  scrollDirection: 'up' | 'down' | null
  lastScrollTime: number
  setCurrentSection: (section: number) => void
  setIsScrolling: (value: boolean) => void
  handleScroll: (direction: 'up' | 'down') => Promise<void>
}

export const useMainStore = create<MainState>((set, get) => ({
  showPersonalConsultationModal: false,

  showFirst: true,
  showTransition: false,
  showThird: false,
  showGallery: false,
  showSecondTransition: false,
  showEnvironmentFirst: false,
  showEnvironmentSecond: false,
  showEnvironmentThird: false,
  showEnvironmentSlider: false,
  showLobbySlider: false,
  showAboutTeam: false,
  showAmenitiesSlider: false,
  showThirdTransition: false,
  showParking: false,
  showParkingSlider: false,
  showMoreProject: false,
  showSelectBuilding: false,
  showFooter: false,

  currentSection: 0,
  isScrolling: false,
  scrollDirection: null,
  lastScrollTime: 0,

  toggleShowPersonalConsultationModal: (value) => {
    set((state) => ({
      showPersonalConsultationModal:
        value === undefined ? !state.showPersonalConsultationModal : value,
    }))
  },

  setShowEnvironmentSecond: (value) => set({ showEnvironmentSecond: value }),
  setShowTransition: (value) => set({ showTransition: value }),
  setShowThird: (value) => set({ showThird: value }),
  setShowGallery: (value) => set({ showGallery: value }),
  setShowSecondTransition: (value) => set({ showSecondTransition: value }),
  setShowEnvironmentFirst: (value) => set({ showEnvironmentFirst: value }),

  setCurrentSection: (section) => set({ currentSection: section }),
  setIsScrolling: (value) => set({ isScrolling: value }),

  handleScroll: async (direction) => {
    const state = get()
    const currentTime = Date.now()

    // if (currentTime - state.lastScrollTime < 500) return
    if (state.isScrolling) return

    const currentSection = state.currentSection
    const nextSection =
      direction === 'down'
        ? Math.min(currentSection + 1, 9)
        : Math.max(currentSection - 1, 0)

    if (nextSection === currentSection) return

    console.log('currentSection', currentSection)
    console.log('nextSection', nextSection)

    set({
      isScrolling: true,
      scrollDirection: direction,
      lastScrollTime: currentTime,
      currentSection: nextSection,
    })

    if (currentSection === 0 && nextSection === 1) {
      set({ showTransition: true })
      await wait(600)
      set({ showFirst: false })
      set({ showTransition: false, showThird: true })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 1 && nextSection === 0) {
      set({ showTransition: true })
      // await wait(600)
      set({ showThird: false })
      set({ showTransition: false, showFirst: true })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 1 && nextSection === 1) {
      set({ showThird: false, showGallery: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 2 && nextSection === 2) {
      set({ showGallery: false, showThird: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 2 && nextSection === 3) {
      set({ showSecondTransition: true, showGallery: false })
      // await wait(900)
      set({ showEnvironmentFirst: true })
      await wait(900)
      set({ showSecondTransition: false })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 3 && nextSection === 2) {
      set({ showSecondTransition: true, showEnvironmentFirst: false })
      // await wait(900)
      set({ showGallery: true })
      await wait(900)
      set({ showSecondTransition: false })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 3 && nextSection === 4) {
      set({ showEnvironmentThird: true, showEnvironmentFirst: false })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 4 && nextSection === 3) {
      set({ showEnvironmentThird: false, showEnvironmentFirst: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 4 && nextSection === 5) {
      set({ showEnvironmentThird: false, showEnvironmentSecond: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 5 && nextSection === 6) {
      set({ showEnvironmentSecond: false, showEnvironmentSlider: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 5 && nextSection === 4) {
      set({ showEnvironmentSecond: false, showEnvironmentThird: true })
      await wait(800)
      set({ isScrolling: false })
    } else if (currentSection === 6 && nextSection === 7) {
      set({
        showEnvironmentSlider: false,
        showAmenitiesSlider: false,
        showThirdTransition: true,
      })
      // await wait(700)
      set({ showParking: true })
      // await wait(600)
      set({ showThirdTransition: false })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 6 && nextSection === 5) {
      set({
        showParking: false,
        showEnvironmentSlider: false,
        showEnvironmentSecond: true,
      })
      await wait(300)
      set({ isScrolling: false })
    } else if (currentSection === 7 && nextSection === 8) {
      set({ showParking: false, showParkingSlider: true })
      await wait(800)
      set({ isScrolling: false })
    }
    // else if (currentSection === 6 && nextSection === 7) {
    //   set({ showSelectBuilding: false, showMoreProject: true })
    //   await wait(800)
    //   set({ isScrolling: false })
    // }
    else {
      // только переключаем базовые экраны, не трогая те, что управляются вручную
      set({
        showFirst: nextSection === 0,
        showTransition: false,
        showThird: nextSection === 1,
        showGallery: nextSection === 2,
        showEnvironmentFirst: nextSection === 3,
        showEnvironmentThird: nextSection === 4,
        showEnvironmentSecond: nextSection === 5,
        showEnvironmentSlider: nextSection === 6,
        showThirdTransition: false,
        showParking: nextSection === 7,
        showParkingSlider: nextSection === 8,
        showFooter: nextSection === 9,
      })
      await wait(800)
      set({ isScrolling: false })
    }
  },
  handleFirstClick: () => {
    set({ showTransition: true })
    setTimeout(() => {
      set({ showFirst: false })
      set({ showTransition: false, showThird: true })
    }, 600)
  },

  toggleShowTransition: (value?: boolean) => {
    set((state) => ({
      showTransition: value === undefined ? !state.showTransition : value,
    }))
  },
  toggleInfoFirst: (value?: boolean) => {
    set((state) => ({
      showFirst: value === undefined ? !state.showFirst : value,
    }))
  },
  handleThirdExitComplete: () => {
    set({ showThird: false, showGallery: true })
  },

  showFirstEnvironment: () => {
    set({ showSecondTransition: true, showGallery: false })
    setTimeout(() => {
      set({ showEnvironmentFirst: true })
    }, 900)
    setTimeout(() => {
      set({ showSecondTransition: false })
    }, 1800)
  },

  setShowEnvironmentSlider: () => {
    set({ showEnvironmentSecond: false, showEnvironmentSlider: true })
  },

  setShowLobbySlider: () => {
    set({ showSecondTransition: true, showEnvironmentSlider: false })
    setTimeout(() => {
      set({ showLobbySlider: true })
    }, 900)
    setTimeout(() => {
      set({ showSecondTransition: false })
    }, 1800)
  },

  setShowAboutTeam: () => {
    set({ showLobbySlider: false, showAboutTeam: true })
  },

  setShowAmenitiesSlider: () => {
    set({ showAboutTeam: false, showAmenitiesSlider: true })
  },

  setShowParking: () => {
    set({ showAmenitiesSlider: false, showThirdTransition: true })
    setTimeout(() => {
      set({ showParking: true })
    }, 700)
    setTimeout(() => {
      set({ showThirdTransition: false })
    }, 1300)
  },
  setShowParkingSlider: () => {
    set({ showParking: false, showParkingSlider: true })
  },
  setShowMoreProject: () => {
    set({ showParkingSlider: false, showMoreProject: true })
  },
  setShowSelectBuilding: () => {
    set({ showMoreProject: false, showSelectBuilding: true })
  },
  setShowFooter: () => {
    set({ showSelectBuilding: false, showFooter: true })
  },
}))
