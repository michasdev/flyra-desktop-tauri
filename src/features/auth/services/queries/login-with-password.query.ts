import { IUserModel } from '@user/models/user'
import axios from '@shared/services/axios.service'
import { IApiResponse } from '@shared/constants/types'

export interface ILoginInput {
  email: string
  password: string
}

export interface ILoginResponse extends IApiResponse {
  token?: string
  user?: Omit<IUserModel, 'token'>
}

export const login = async ({ email, password }: ILoginInput): Promise<ILoginResponse> => {
  const { data } = await axios.post<ILoginResponse>('/auth/sign-in', { email, password })
  return data
}
