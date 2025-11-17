'use client'

import Link from 'next/link'
import { Button } from '@/components/Button'
import { useAuth } from '@/context/AuthContext'
import { ArrowRightIcon, BarChart3Icon, ZapIcon, ShieldCheckIcon } from 'lucide-react'

export default function Landing() {
  const { isAuthenticated } = useAuth()
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold animate-pulse">
              ✨ Modern Form Builder
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent animate-slide-up">
            Create Beautiful Forms
            <br />
            in Minutes
          </h1>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-slide-up animation-delay-200">
            Build, share, and analyze forms with our intuitive platform. Get
            powerful insights with beautiful charts and analytics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up animation-delay-400">
            <Link href="/form/1">
              <Button size="lg" variant="primary">
                Go to Form
                <ArrowRightIcon className="w-5 h-5 ml-2 inline" />
              </Button>
            </Link>
            {isAuthenticated && (
              <Link href="/admin">
                <Button size="lg" variant="outline">
                  View Dashboard
                </Button>
              </Link>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 animate-slide-up animation-delay-600">
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/20">
            <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center mb-4">
              <ZapIcon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Lightning Fast
            </h3>
            <p className="text-gray-600">
              Create forms in seconds with our intuitive drag-and-drop builder.
              No coding required.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/20">
            <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
              <BarChart3Icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Powerful Analytics
            </h3>
            <p className="text-gray-600">
              Visualize your data with beautiful charts and get actionable
              insights instantly.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-white/20">
            <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-800">
              Secure & Reliable
            </h3>
            <p className="text-gray-600">
              Your data is safe with us. Enterprise-grade security for all your
              forms.
            </p>
          </div>
        </div>

        {/* CTA Section - Only for Admin */}
        {isAuthenticated && (
          <div className="mt-24 text-center bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl p-12 shadow-2xl animate-slide-up animation-delay-800">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Join thousands of users creating amazing forms today.
            </p>
            <Link href="/admin/create">
              <Button size="lg" variant="secondary">
                Start Building Now
              </Button>
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animation-delay-800 {
          animation-delay: 0.8s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  )
}

