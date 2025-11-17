'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    // Don't redirect if already on login page
    if (pathname === '/admin/login') {
      return
    }

    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      router.push('/admin/login')
    }
  }, [isAuthenticated, router, pathname])

  // Show nothing while checking authentication (unless on login page)
  if (pathname !== '/admin/login' && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memeriksa autentikasi...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

