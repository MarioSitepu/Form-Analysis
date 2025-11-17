'use client'

import { usePathname } from 'next/navigation'
import { Navbar } from './Navbar'

export function ConditionalNavbar() {
  const pathname = usePathname()
  
  // Hide navbar on login page
  if (pathname === '/admin/login') {
    return null
  }
  
  return <Navbar />
}

