import {
  ILoginResponse,
  ILoginInput,
  login
} from '@auth/services/queries/login-with-password.query'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import { AxiosError } from 'axios'
import { useUserStore } from '@user/hooks/stores/useUserStore'
import { useLocalStorage } from '@shared/hooks/misc/useLocalStorage'
import {
  ISendResetPasswordEmailInput,
  sendResetPasswordEmail,
  TSendResetPasswordEmailResponse
} from '@auth/services/queries/send-reset-password.query'
import { useNavigate } from 'react-router-dom'

const usePasswordLogin = () => {
  const { setItem } = useLocalStorage()
  const { setUser } = useUserStore((store) => store)
  const navigate = useNavigate()
  const { mutate, isPending } = useMutation<
    ILoginResponse,
    AxiosError<ILoginResponse>,
    ILoginInput
  >({
    mutationKey: ['login-with-password'],
    mutationFn: login,
    onSuccess: (response) => {
      if (response.message) {
        toast.error(response.message)
        return
      }

      if (response.statusCode !== 200 && response.statusCode !== 201) {
        toast.error('Falha ao realizar login')
        return
      }

      if (response.data.token && response.data.user) {
        setUser({
          ...response.data.user,
          token: response.data.token
        })
        setItem('auth-token', response.data.token)
        navigate('/home')
        return
      }

      return toast.error('Ocorreu um erro ao fazer login')
    },
    onError: (error) => {
      if (error.response && error.response.data && error.response.data.message) {
        toast.error(error.response.data.message)
        return
      }
      toast.error('Ocorreu um erro ao fazer login')
    }
  })

  const { mutate: resetPasswordMutate, isPending: isLoadingResetPassword } = useMutation<
    TSendResetPasswordEmailResponse,
    AxiosError<TSendResetPasswordEmailResponse>,
    ISendResetPasswordEmailInput
  >({
    mutationKey: ['reset-password'],
    mutationFn: sendResetPasswordEmail,
    onSuccess: (response) => {
      if (response.message) {
        toast.error(response.message)
        return
      }
      if (response.statusCode !== 200 && response.statusCode !== 201) {
        toast.error('Falha ao enviar e-mail de recuperação de senha')
        return
      }
      return toast.success('E-mail de recuperação de senha enviado com sucesso')
    },
    onError: (error) => {
      if (error.response && error.response.data && error.response.data.message) {
        toast.error(error.response.data.message)
        return
      }
      toast.error('Ocorreu um erro ao enviar seu e-mail de recuperação de senha')
    }
  })

  const loginWithPassword = async (email: string, password: string) => {
    mutate({ email, password })
  }

  const resetPassword = async (email: string) => {
    resetPasswordMutate({ email })
  }
  return {
    isLoadingLogin: isPending,
    isLoadingResetPassword,
    loginWithEmail: loginWithPassword,
    resetPassword
  }
}

export { usePasswordLogin }
