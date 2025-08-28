import axios from '@shared/services/axios.service'
import { IApiResponse } from '@shared/constants/types'

export interface ISendResetPasswordEmailInput {
  email: string
}

export type TSendResetPasswordEmailResponse = IApiResponse

export const sendResetPasswordEmail = async ({
  email
}: ISendResetPasswordEmailInput): Promise<TSendResetPasswordEmailResponse> => {
  const { data } = await axios.post<TSendResetPasswordEmailResponse>('/auth/send-reset-password', {
    email,
    type: 'reset'
  })
  return data
}
