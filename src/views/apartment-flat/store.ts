import { create } from 'zustand/index'
import { Apartment } from '@/shared/api/types'
import apartmentImage from '../../../public/images/apartment-item.png'

interface ApartmentState {
  apartment: Apartment
}

export const useApartmentStore = create<ApartmentState>(() => ({
  apartment: {
    uuid: '1',
    section: 1,
    flat: 3,
    square: 123.4,
    price: 52369832,
    discount: 48369832,
    image: apartmentImage.src,
  },
}))
