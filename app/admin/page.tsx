'use client'

import Link from 'next/link'
import { useFormContext } from '@/context/FormContext'
import { StatCard } from '@/components/StatCard'
import { Card } from '@/components/Card'
import { Button } from '@/components/Button'
import { FileTextIcon, UsersIcon, TrendingUpIcon, PlusCircleIcon, EyeIcon } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export default function Dashboard() {
  const { forms, responses } = useFormContext()
  const totalForms = forms.length
  const totalResponses = responses.length
  const avgResponsesPerForm = totalForms > 0 ? (totalResponses / totalForms).toFixed(1) : '0'

  // Chart data - responses per form
  const formResponseData = forms.map(form => ({
    name: form.title.length > 20 ? form.title.substring(0, 20) + '...' : form.title,
    responses: form.responseCount
  }))

  // Pie chart data - form distribution
  const pieData = forms.map(form => ({
    name: form.title.length > 15 ? form.title.substring(0, 15) + '...' : form.title,
    value: form.responseCount
  }))

  const COLORS = ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#10b981', '#ef4444']

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-slide-down">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-gray-600 mt-2">
              Overview of your forms and responses
            </p>
          </div>
          <Link href="/admin/create">
            <Button variant="primary">
              <PlusCircleIcon className="w-5 h-5 mr-2 inline" />
              Create New Form
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 animate-fade-in">
          <StatCard
            title="Total Forms"
            value={totalForms}
            icon={FileTextIcon}
            gradient="bg-gradient-to-r from-purple-500 to-purple-700"
            trend="+12%"
          />
          <StatCard
            title="Total Responses"
            value={totalResponses}
            icon={UsersIcon}
            gradient="bg-gradient-to-r from-blue-500 to-blue-700"
            trend="+23%"
          />
          <StatCard
            title="Avg. Responses"
            value={avgResponsesPerForm}
            icon={TrendingUpIcon}
            gradient="bg-gradient-to-r from-pink-500 to-pink-700"
            trend="+8%"
          />
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8 animate-slide-up">
          <Card>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Responses per Form
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={formResponseData}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="responses" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Form Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Forms List */}
        <Card className="animate-slide-up animation-delay-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Your Forms</h3>
          </div>

          {forms.length === 0 ? (
            <div className="text-center py-12">
              <FileTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg mb-4">
                No forms yet. Create your first form!
              </p>
              <Link href="/admin/create">
                <Button variant="primary">Create Form</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {forms.map(form => (
                <div
                  key={form.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl hover:shadow-lg transition-all duration-300 border border-purple-100"
                >
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">
                      {form.title}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      {form.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <UsersIcon className="w-4 h-4 mr-1" />
                        {form.responseCount} responses
                      </span>
                      <span>{form.questions.length} questions</span>
                      <span>
                        {new Date(form.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/form/${form.id}`}>
                      <Button variant="outline" size="sm">
                        <EyeIcon className="w-4 h-4 mr-1 inline" />
                        View Form
                      </Button>
                    </Link>
                    <Link href={`/admin/forms/${form.id}`}>
                      <Button variant="primary" size="sm">
                        View Responses
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-down {
          animation: slide-down 0.6s ease-out;
        }
      `}</style>
    </div>
  )
}

