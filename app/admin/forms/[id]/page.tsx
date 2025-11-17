'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useFormContext } from '@/context/FormContext'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { ArrowLeftIcon, UsersIcon } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

export default function FormResponses() {
  const params = useParams()
  const id = params.id as string
  const { getFormById, getResponsesByFormId } = useFormContext()
  const form = getFormById(id)
  const responses = getResponsesByFormId(id)

  if (!form) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center">
        <Card className="text-center p-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Form not found
          </h2>
          <Link href="/admin">
            <Button variant="primary">Back to Dashboard</Button>
          </Link>
        </Card>
      </div>
    )
  }

  // Analyze responses for select questions
  const selectQuestions = form.questions.filter(q => q.type === 'select')
  const chartData = selectQuestions.map(question => {
    const answerCounts: Record<string, number> = {}
    responses.forEach(response => {
      const answer = response.answers[question.id]
      if (answer) {
        answerCounts[answer] = (answerCounts[answer] || 0) + 1
      }
    })
    return {
      question: question.label,
      data: Object.entries(answerCounts).map(([name, value]) => ({
        name,
        value
      }))
    }
  })

  const COLORS = ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-slide-down">
          <Link
            href="/admin"
            className="inline-flex items-center text-purple-600 hover:text-purple-700 mb-4"
          >
            <ArrowLeftIcon className="w-5 h-5 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            {form.title}
          </h1>
          <p className="text-gray-600 mt-2">{form.description}</p>
          <div className="flex items-center mt-4 text-gray-600">
            <UsersIcon className="w-5 h-5 mr-2" />
            <span className="font-semibold">{responses.length} responses</span>
          </div>
        </div>

        {responses.length === 0 ? (
          <Card className="text-center py-12 animate-fade-in">
            <UsersIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No responses yet
            </h3>
            <p className="text-gray-500 mb-6">
              Share your form to start collecting responses
            </p>
            <Link href={`/form/${form.id}`}>
              <Button variant="primary">View Form</Button>
            </Link>
          </Card>
        ) : (
          <>
            {/* Charts for select questions */}
            {chartData.length > 0 && (
              <div className="grid lg:grid-cols-2 gap-6 mb-8">
                {chartData.map((chart, index) => (
                  <Card key={index} className="animate-scale-in">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                      {chart.question}
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={chart.data}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) =>
                            `${name} (${(percent * 100).toFixed(0)}%)`
                          }
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {chart.data.map((entry, idx) => (
                            <Cell
                              key={`cell-${idx}`}
                              fill={COLORS[idx % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </Card>
                ))}
              </div>
            )}

            {/* Responses Table */}
            <Card className="animate-slide-up">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                All Responses
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-purple-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Date
                      </th>
                      {form.questions.map(question => (
                        <th
                          key={question.id}
                          className="text-left py-3 px-4 font-semibold text-gray-700"
                        >
                          {question.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {responses.map(response => (
                      <tr
                        key={response.id}
                        className="border-b border-gray-200 hover:bg-purple-50 transition-colors"
                      >
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(response.submittedAt).toLocaleDateString()}
                        </td>
                        {form.questions.map(question => (
                          <td
                            key={question.id}
                            className="py-3 px-4 text-sm text-gray-800"
                          >
                            {response.answers[question.id] || '-'}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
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
          animation: scale-in 0.4s ease-out;
        }
      `}</style>
    </div>
  )
}

