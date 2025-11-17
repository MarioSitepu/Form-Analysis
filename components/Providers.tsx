'use client'

import { FormProvider } from '@/context/FormContext'
import { AuthProvider } from '@/context/AuthContext'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <FormProvider>{children}</FormProvider>
    </AuthProvider>
  )
}

