import { api } from '@/shared/api'

export const getFlatFx = (id: number) =>
  api.get(`/flats/${id}`).then((res) => res.data)
