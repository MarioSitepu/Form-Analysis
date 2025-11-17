'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useFormContext } from '@/context/FormContext'
import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { CheckCircleIcon, SendIcon, HomeIcon } from 'lucide-react'
import Link from 'next/link'

export default function FormViewer() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const { getFormById, addResponse } = useFormContext()
  const form = getFormById(id)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!form) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center">
        <Card className="text-center p-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Form not found
          </h2>
          <Button variant="primary" onClick={() => router.push('/')}>
            Go Home
          </Button>
        </Card>
      </div>
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Validate required fields
    const newErrors: Record<string, string> = {}
    form.questions.forEach(question => {
      if (question.required && !answers[question.id]?.trim()) {
        newErrors[question.id] = 'This field is required'
      }
    })
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    addResponse({
      formId: form.id,
      answers
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-4">
        <Card className="text-center p-12 max-w-md animate-scale-in">
          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircleIcon className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h2>
          <p className="text-gray-600 mb-8">
            Your response has been submitted successfully.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="primary" onClick={() => router.push('/')}>
              Back to Form
            </Button>
            <Link href="/landing">
              <Button variant="outline">
                <HomeIcon className="w-5 h-5 mr-2 inline" />
                Landing Page
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Form Header */}
        <div className="mb-4 flex justify-end">
          <Link href="/landing">
            <Button variant="outline" size="sm">
              <HomeIcon className="w-4 h-4 mr-2 inline" />
              Landing Page
            </Button>
          </Link>
        </div>
        <Card className="mb-8 animate-slide-down" gradient>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            {form.title}
          </h1>
          <p className="text-gray-600 text-lg">{form.description}</p>
          <div className="mt-4 text-sm text-gray-500">
            {form.questions.length} questions •{' '}
            {form.questions.filter(q => q.required).length} required
          </div>
        </Card>

        {/* Form Questions */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {form.questions.map((question, index) => (
            <Card
              key={question.id}
              className="animate-slide-up"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold mb-3">
                  Question {index + 1}
                </span>
              </div>

              {question.type === 'select' ? (
                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-3">
                    {question.label}
                    {question.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                  <select
                    value={answers[question.id] || ''}
                    onChange={e => {
                      setAnswers({
                        ...answers,
                        [question.id]: e.target.value
                      })
                      setErrors({
                        ...errors,
                        [question.id]: ''
                      })
                    }}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 outline-none bg-white text-gray-800"
                    required={question.required}
                  >
                    <option value="">Select an option</option>
                    {question.options?.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors[question.id] && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors[question.id]}
                    </p>
                  )}
                </div>
              ) : (
                <Input
                  label={question.label}
                  type={question.type === 'email' ? 'email' : 'text'}
                  value={answers[question.id] || ''}
                  onChange={e => {
                    setAnswers({
                      ...answers,
                      [question.id]: e.target.value
                    })
                    setErrors({
                      ...errors,
                      [question.id]: ''
                    })
                  }}
                  required={question.required}
                  multiline={question.type === 'textarea'}
                  error={errors[question.id]}
                />
              )}
            </Card>
          ))}

          {/* Submit Button */}
          <div
            className="flex justify-end animate-slide-up"
            style={{
              animationDelay: `${form.questions.length * 0.1}s`
            }}
          >
            <Button type="submit" variant="primary" size="lg">
              <SendIcon className="w-5 h-5 mr-2 inline" />
              Submit Response
            </Button>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}

