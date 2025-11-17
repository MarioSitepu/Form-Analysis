'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useFormContext } from '@/context/FormContext'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { FileTextIcon, HomeIcon } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const router = useRouter()
  const { forms } = useFormContext()

  useEffect(() => {
    // Redirect ke form pertama jika ada
    if (forms.length > 0) {
      router.push(`/form/${forms[0].id}`)
    }
  }, [forms, router])

  // Jika tidak ada form, tampilkan pesan
  if (forms.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="text-center p-12 max-w-md animate-fade-in">
          <FileTextIcon className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No Form Available
          </h2>
          <p className="text-gray-600 mb-6">
            There are no forms available at the moment. Please create a form first.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/admin/create">
              <Button variant="primary">Create Form</Button>
            </Link>
            <Link href="/landing">
              <Button variant="outline">
                <HomeIcon className="w-5 h-5 mr-2 inline" />
                Landing Page
              </Button>
            </Link>
          </div>
        </Card>

        <style jsx>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          .animate-fade-in {
            animation: fade-in 0.6s ease-out;
          }
        `}</style>
      </div>
    )
  }

  // Loading state saat redirect
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Loading form...</p>
      </div>
    </div>
  )
}
