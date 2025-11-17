'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { LayoutDashboardIcon, PlusCircleIcon, LogOutIcon } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Button } from './Button'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, logout } = useAuth()
  const isAdmin = pathname?.startsWith('/admin')

  return (
    <nav className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              FormBuilder
            </span>
          </Link>

          <div className="flex items-center space-x-4">
            {isAdmin && isAuthenticated ? (
              <>
                <Link
                  href="/admin"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    pathname === '/admin'
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <LayoutDashboardIcon className="w-5 h-5" />
                  <span className="font-medium">Dashboard</span>
                </Link>
                <Link
                  href="/admin/create"
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-200 ${
                    pathname === '/admin/create'
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <PlusCircleIcon className="w-5 h-5" />
                  <span className="font-medium">Create Form</span>
                </Link>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    logout()
                    router.push('/')
                  }}
                  className="flex items-center space-x-2"
                >
                  <LogOutIcon className="w-4 h-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              !pathname?.startsWith('/admin/login') && (
                <Link
                  href="/admin/login"
                  className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  <LayoutDashboardIcon className="w-5 h-5" />
                  <span className="font-medium">Admin Panel</span>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}