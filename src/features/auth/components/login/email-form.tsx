import logo from '@assets/logos/logo-mini-260x260.png'
import googleLogo from '@assets/images/google-logo.svg'

import { TUserEmailLogin, UserEmailLoginSchema } from '@auth/validators/login.schema'
import { FieldErrors, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { Button } from '@shared/components/ui/button'
import { Separator } from '@shared/components/ui/separator'
import { Input } from '@shared/components/ui/input'
import { Label } from '@shared/components/ui/label'
import { toast } from 'sonner'

import { usePasswordLogin } from '@auth/hooks/usePasswordLogin'
import Loader from '@shared/components/ui/loader'
import { EyeIcon, EyeOffIcon, RectangleEllipsis } from 'lucide-react'
import { z } from 'zod'
import { useEffect, useState } from 'react'
import { useOtpLogin } from '@auth/hooks/useOtpLogin'

export default function EmailForm({
  setIsOtpLogin,
  setEmail
}: {
  setIsOtpLogin: (isOtpLogin: boolean) => void
  setEmail: (email: string) => void
}) {
  const { sendOtpLoginEmail, isLoadingSendOtp } = useOtpLogin({
    setIsOtpLogin
  })
  const { loginWithEmail, isLoadingLogin, isLoadingResetPassword, resetPassword } =
    usePasswordLogin()
  const { register, handleSubmit, watch } = useForm<TUserEmailLogin>({
    resolver: zodResolver(UserEmailLoginSchema)
  })
  const [isVisible, setIsVisible] = useState<boolean>(false)


  const watchEmail = watch('email')

  const onSubmit = (data: TUserEmailLogin): void => {
    loginWithEmail(data.email, data.password)
  }

  const onError = (errors: FieldErrors<TUserEmailLogin>): void => {
    const firstError = Object.values(errors)[0]
    if (firstError?.message) {
      toast.error(firstError.message)
      return
    }
    toast.error('Ocorreu um erro ao fazer login')
    return
  }

  const handleGoToOtpLogin = (): void => {
    if (!watchEmail) {
      toast.error('Por favor, preencha o campo de email para seguir com o login.')
      return
    }

    const emailValidation = z.string().email().safeParse(watchEmail)

    if (!emailValidation.success) {
      toast.error('Por favor, insira um email válido.')
      return
    }

    sendOtpLoginEmail(watchEmail, true)
  }

  const handlePasswordReset = (): void => {
    if (!watchEmail) {
      toast.error('Por favor, preencha o campo de email para redefinir sua senha.')
      return
    }

    const emailValidation = z.string().email().safeParse(watchEmail)

    if (!emailValidation.success) {
      toast.error('Por favor, insira um email válido.')
      return
    }

    resetPassword(watchEmail)
  }

  useEffect(() => {
    setEmail(watchEmail)
  }, [watchEmail])

  const toggleVisibility = () => setIsVisible((prevState) => !prevState)


  return (
    <form onSubmit={handleSubmit(onSubmit, onError)} className="px-1 flex flex-col gap-5">
      <div className="flex flex-col gap-2 items-center">
        <img className="size-20" src={logo} alt="Flyra Logo" />
        <h1 className="text-3xl text-center font-bold text-foreground">Fazer Login</h1>
      </div>
      <div className="flex flex-col gap-5 items-center">
        <div className="flex flex-col gap-2 w-full">
          <Label className="absolute -mt-[0.30rem] ml-4 bg-background">Email</Label>
          <Input {...register('email')} className="h-11" />
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div className="relative">
            <Label className="absolute -mt-[0.30rem] ml-4 bg-background">Senha</Label>
            <Input {...register('password')} type={isVisible ? "text" : "password"} className="pe-9 h-11" />
            <button
              className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md transition-[color,box-shadow] outline-none focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
              onClick={toggleVisibility}
              aria-label={isVisible ? "Hide password" : "Show password"}
              aria-pressed={isVisible}
              aria-controls="password"
            >
              {isVisible ? (
                <EyeOffIcon size={16} aria-hidden="true" />
              ) : (
                <EyeIcon size={16} aria-hidden="true" />
              )}
            </button>
          </div>

          <p className="text-sm text-muted-foreground cursor-pointer" onClick={handlePasswordReset}>
            Esqueceu sua senha ou ainda não tem uma?
          </p>
        </div>
        <Button
          className="h-11 text-primary-foreground dark:text-foreground relative flex flex-row items-center w-full"
          type="submit"
          disabled={isLoadingLogin}
        >
          {!isLoadingLogin && !isLoadingResetPassword ? 'Entrar' : <Loader />}
        </Button>
        <div className="w-full flex flex-row items-center gap-2 my-1">
          <Separator className="bg-muted w-auto flex-1" />
          <p className="text-sm">ou</p>
          <Separator className="bg-muted w-auto flex-1" />
        </div>
        <Button
          variant={'card'}
          className="h-11 text-foreground relative flex flex-row items-center w-full"
        >
          <img className="size-5 absolute left-3" src={googleLogo} alt="Google Logo" />
          Continuar com Google
        </Button>
        <Button
          variant={'card'}
          className="h-11 text-foreground relative flex flex-row items-center w-full"
          type="button"
          onClick={handleGoToOtpLogin}
        >
          <RectangleEllipsis className="!size-5 absolute left-3" />
          {!isLoadingSendOtp ? (
            'Receber código de login por email'
          ) : (
            <Loader />
          )}
        </Button>
        <div className="flex flex-col gap-1 items-center text-sm">
          <p>Copiryght © 2025 Flyra Drones, Inc.</p>
          <p>v0.0.1-rick-primarious</p>
        </div>
      </div>
    </form>
  )
}
