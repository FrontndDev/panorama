import { api } from '@/shared/api'

export const getFlatsFx = () => api.get('/flats').then((res) => res.data)
