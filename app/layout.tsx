import type { Metadata } from 'next'
import { Providers } from '@/components/Providers'
import { ConditionalNavbar } from '@/components/ConditionalNavbar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Form Builder',
  description: 'Create beautiful forms in minutes',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen w-full">
            <ConditionalNavbar />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}

