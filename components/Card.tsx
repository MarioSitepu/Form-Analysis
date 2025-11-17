import React, { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}
export function Card({
  children,
  className = '',
  hover = false,
  gradient = false
}: CardProps) {
  const baseStyles = 'rounded-2xl p-6 transition-all duration-300';
  const glassStyles = 'bg-white/80 backdrop-blur-lg border border-white/20 shadow-xl';
  const gradientStyles = 'bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-100';
  const hoverStyles = hover ? 'hover:scale-105 hover:shadow-2xl cursor-pointer' : '';
  return (
    <div
      className={`${baseStyles} ${gradient ? gradientStyles : glassStyles} ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  )
}