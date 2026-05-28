import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from './client'

export interface Template {
  id: string
  name: string
  preview_url: string
  config_json: Record<string, unknown>
}

export interface Card {
  id: string
  recipient_name: string
  template: string
  status: 'draft' | 'collecting' | 'delivered' | 'expired'
  delivery_date: string
  contributor_token: string
  view_token: string
  gift_pool_enabled: boolean
  created_at: string
}

export interface Contribution {
  id: string
  contributor_name: string
  message: string
  media_url: string
  media_type: 'photo' | 'gif' | 'none'
  emoji_reactions: Record<string, number>
  panel_order: number
  is_approved: boolean
  created_at: string
}

export interface Plan {
  id: string
  name: string
  price_cents: number
  features: string[]
}

export function useTemplates() {
  return useQuery({
    queryKey: ['templates'],
    queryFn: () => api.get<Template[]>('/templates/').then((r) => r.data),
  })
}

export function useCreateCard() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: { recipient_name: string; template: string; delivery_date: string }) =>
      api.post<Card>('/cards/', data).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cards'] }),
  })
}

export function useUpdateCard(cardId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Partial<Card>) =>
      api.patch<Card>(`/cards/${cardId}/`, data).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['card', cardId] }),
  })
}

export function useCardSummary(cardId: string) {
  return useQuery({
    queryKey: ['card-summary', cardId],
    queryFn: () =>
      api.get<{ card: Card & { template: Template }; plans: Plan[] }>(`/cards/${cardId}/summary/`).then((r) => r.data),
    enabled: !!cardId,
  })
}

export function useCardDashboard(cardId: string) {
  return useQuery({
    queryKey: ['dashboard', cardId],
    queryFn: () =>
      api
        .get<{
          card: Card
          progress: { total_contributors: number; submitted: number; percentage: number }
          contributions: Contribution[]
        }>(`/cards/${cardId}/dashboard/`)
        .then((r) => r.data),
    enabled: !!cardId,
    refetchInterval: 30_000,
  })
}

export function useCardContributors(cardId: string) {
  return useQuery({
    queryKey: ['contributors', cardId],
    queryFn: () =>
      api
        .get<{ id: string; contributor_name: string; status: 'submitted' | 'pending'; created_at: string }[]>(
          `/cards/${cardId}/contributors/`
        )
        .then((r) => r.data),
    enabled: !!cardId,
  })
}

export function useSendInvite(cardId: string) {
  return useMutation({
    mutationFn: (emails: string[]) =>
      api.post<{ sent: number }>(`/cards/${cardId}/invite/`, { emails }).then((r) => r.data),
  })
}

export function useDeliverCard(cardId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => api.post(`/cards/${cardId}/deliver/`).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['dashboard', cardId] }),
  })
}

export function useApproveContribution() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, is_approved }: { id: string; is_approved: boolean }) =>
      api.patch<Contribution>(`/contributions/${id}/approve/`, { is_approved }).then((r) => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['dashboard'] }),
  })
}

export function useContributeContext(token: string) {
  return useQuery({
    queryKey: ['contribute', token],
    queryFn: () =>
      api
        .get<{
          card_id: string
          recipient_name: string
          organiser_name: string
          template: { id: string; name: string; config_json: Record<string, unknown> }
          delivery_date: string
          days_remaining: number
        }>(`/contribute/${token}/`)
        .then((r) => r.data),
    enabled: !!token,
  })
}

export function useContributePreview(token: string) {
  return useQuery({
    queryKey: ['contribute-preview', token],
    queryFn: () =>
      api
        .get<{ card_id: string; recipient_name: string; template: Template; contributions: Contribution[] }>(
          `/contribute/${token}/preview/`
        )
        .then((r) => r.data),
    enabled: !!token,
    refetchInterval: 10_000,
  })
}

export function useCardViewer(viewToken: string) {
  return useQuery({
    queryKey: ['viewer', viewToken],
    queryFn: () =>
      api
        .get<{
          card: { id: string; recipient_name: string; template: Template; delivery_date: string }
          contributions: Contribution[]
          total_contributors: number
        }>(`/view/${viewToken}/`)
        .then((r) => r.data),
    enabled: !!viewToken,
  })
}
