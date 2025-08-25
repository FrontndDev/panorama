import { api } from '@/shared/api'

interface LeaveRequest {
  name: string
  phone: string
  consent: boolean
}

export const leaveRequest = (body: LeaveRequest) =>
  api
    .post('https://subdomain.amocrm.ru/api/v4/leads/complex', body)
    .then((response) => response.data)
