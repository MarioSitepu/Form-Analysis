import React from 'react'
import { LucideIcon } from 'lucide-react'
interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  gradient: string
  trend?: string
}
export function StatCard({
  title,
  value,
  icon: Icon,
  gradient,
  trend
}: StatCardProps) {
  return (
    <div
      className={`rounded-2xl p-6 ${gradient} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
          <Icon className="w-6 h-6" />
        </div>
        {trend && (
          <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-sm font-medium opacity-90 mb-1">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  )
}