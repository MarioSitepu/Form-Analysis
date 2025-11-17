'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useFormContext } from '@/context/FormContext'
import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import { Button } from '@/components/Button'
import { Question } from '@/types'
import { PlusCircleIcon, TrashIcon, SaveIcon } from 'lucide-react'

export default function FormBuilder() {
  const router = useRouter()
  const { addForm } = useFormContext()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [questions, setQuestions] = useState<Question[]>([])

  const addQuestion = () => {
    const newQuestion: Question = {
      id: `q${Date.now()}`,
      type: 'text',
      label: '',
      required: false
    }
    setQuestions([...questions, newQuestion])
  }

  const updateQuestion = (id: string, field: keyof Question, value: any) => {
    setQuestions(
      questions.map(q =>
        q.id === id
          ? {
              ...q,
              [field]: value
            }
          : q
      )
    )
  }

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || questions.length === 0) {
      alert('Please add a title and at least one question')
      return
    }
    addForm({
      title,
      description,
      questions
    })
    router.push('/admin')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 animate-slide-down">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Create New Form
          </h1>
          <p className="text-gray-600 mt-2">
            Build your custom form with multiple question types
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form Details */}
          <Card className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Form Details
            </h2>
            <div className="space-y-4">
              <Input
                label="Form Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g., Customer Feedback Survey"
                required
              />
              <Input
                label="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Brief description of your form"
                multiline
              />
            </div>
          </Card>

          {/* Questions */}
          <Card className="animate-slide-up">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Questions</h2>
              <Button
                type="button"
                onClick={addQuestion}
                variant="secondary"
                size="sm"
              >
                <PlusCircleIcon className="w-5 h-5 mr-2 inline" />
                Add Question
              </Button>
            </div>

            {questions.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-xl">
                <p className="text-gray-500 mb-4">
                  No questions yet. Click "Add Question" to start!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <div
                    key={question.id}
                    className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100 animate-scale-in"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-gray-700">
                        Question {index + 1}
                      </h3>
                      <button
                        type="button"
                        onClick={() => deleteQuestion(question.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <TrashIcon className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      <Input
                        label="Question Label"
                        value={question.label}
                        onChange={e =>
                          updateQuestion(question.id, 'label', e.target.value)
                        }
                        placeholder="Enter your question"
                        required
                      />

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Question Type
                          </label>
                          <select
                            value={question.type}
                            onChange={e =>
                              updateQuestion(question.id, 'type', e.target.value)
                            }
                            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 outline-none bg-white"
                          >
                            <option value="text">Short Text</option>
                            <option value="email">Email</option>
                            <option value="textarea">Long Text</option>
                            <option value="select">Multiple Choice</option>
                          </select>
                        </div>

                        <div className="flex items-end">
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={question.required}
                              onChange={e =>
                                updateQuestion(
                                  question.id,
                                  'required',
                                  e.target.checked
                                )
                              }
                              className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                            />
                            <span className="text-sm font-semibold text-gray-700">
                              Required
                            </span>
                          </label>
                        </div>
                      </div>

                      {question.type === 'select' && (
                        <Input
                          label="Options (comma-separated)"
                          value={question.options?.join(', ') || ''}
                          onChange={e =>
                            updateQuestion(
                              question.id,
                              'options',
                              e.target.value.split(',').map(o => o.trim())
                            )
                          }
                          placeholder="Option 1, Option 2, Option 3"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Submit */}
          <div className="flex justify-end space-x-4 animate-slide-up animation-delay-200">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push('/admin')}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="lg">
              <SaveIcon className="w-5 h-5 mr-2 inline" />
              Save Form
            </Button>
          </div>
        </form>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}

