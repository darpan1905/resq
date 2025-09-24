import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(date)
}

export function formatETA(eta: Date): string {
  const now = new Date()
  const diff = eta.getTime() - now.getTime()
  const minutes = Math.ceil(diff / (1000 * 60))
  
  if (minutes <= 0) return 'Arriving now'
  if (minutes === 1) return '1 minute'
  return `${minutes} minutes`
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'text-red-600 bg-red-100'
    case 'high': return 'text-orange-600 bg-orange-100'
    case 'medium': return 'text-yellow-600 bg-yellow-100'
    case 'low': return 'text-green-600 bg-green-100'
    default: return 'text-gray-600 bg-gray-100'
  }
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'reported': return 'text-blue-600 bg-blue-100'
    case 'dispatched': return 'text-purple-600 bg-purple-100'
    case 'en-route': return 'text-orange-600 bg-orange-100'
    case 'on-scene': return 'text-green-600 bg-green-100'
    case 'resolved': return 'text-gray-600 bg-gray-100'
    default: return 'text-gray-600 bg-gray-100'
  }
}
