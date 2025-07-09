import { ILoginResponse } from '@auth/services/queries/login-with-password.query'
import axios from '@shared/services/axios.service'

export interface ILoginWithOtpInput {
  email: string
  code: string
}

export type TLoginWithOtpResponse = ILoginResponse

export const loginWithOtp = async ({
  email,
  code
}: ILoginWithOtpInput): Promise<TLoginWithOtpResponse> => {
  const { data } = await axios.post<TLoginWithOtpResponse>('/auth/validate-otp-login', {
    email,
    code
  })
  return data
}
