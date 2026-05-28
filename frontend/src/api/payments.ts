import { useMutation } from '@tanstack/react-query'
import api from './client'

export function useCreatePaymentIntent() {
  return useMutation({
    mutationFn: ({ card_id, plan_type }: { card_id: string; plan_type: string }) =>
      api.post<{ client_secret: string }>('/payments/intent/', { card_id, plan_type }).then((r) => r.data),
  })
}
