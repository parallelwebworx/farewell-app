import { useMutation } from '@tanstack/react-query'
import api from './client'
import { Contribution } from './cards'

export function useSubmitMessage(token: string) {
  return useMutation({
    mutationFn: (data: {
      contributor_name: string
      message: string
      emoji_reactions: Record<string, number>
    }) => api.post<Contribution>(`/contribute/${token}/message/`, data).then((r) => r.data),
  })
}

export function useUploadMedia(token: string) {
  return useMutation({
    mutationFn: ({ file, media_type }: { file: File; media_type: 'photo' | 'gif' }) => {
      const form = new FormData()
      form.append('file', file)
      form.append('media_type', media_type)
      return api
        .post<{ media_url: string; media_type: string }>(`/contribute/${token}/media/`, form, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((r) => r.data)
    },
  })
}
