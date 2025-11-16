import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  timeout: 10000,
})

export interface SponsorPayload {
  company_name: string
  website?: string | null
  industry_id?: number | null
  status: string
  description?: string | null
  contacts: Array<{
    name: string
    email: string
    phone: string
    position?: string | null
  }>
}

export const SponsorService = {
  getAll() {
    return api.get('/sponsors')
  },

  getById(id: number) {
    return api.get(`/sponsors/${id}`)
  },

  create(data: SponsorPayload) {
    return api.post('/sponsors', data)
  },

  update(id: number, data: SponsorPayload) {
    return api.patch(`/sponsors/${id}`, data)
  },

  delete(id: number) {
    return api.delete(`/sponsors/${id}`)
  },
}