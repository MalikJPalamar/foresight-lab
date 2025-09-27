'use client'

import { MessageCircle, Plus, BookOpen, Target } from 'lucide-react'

export function QuickActions() {
  const actions = [
    {
      title: 'Start Socratic Dialogue',
      description: 'Challenge your assumptions',
      icon: MessageCircle,
      color: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      title: 'Add New Signal',
      description: 'Capture market signals',
      icon: Plus,
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      title: 'Study Module',
      description: 'Continue learning',
      icon: BookOpen,
      color: 'bg-purple-500 hover:bg-purple-600',
    },
    {
      title: 'Create Scenario',
      description: 'Plan for the future',
      icon: Target,
      color: 'bg-orange-500 hover:bg-orange-600',
    },
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Quick Actions
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <button
            key={action.title}
            className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-colors text-left group"
          >
            <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
              {action.title}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {action.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
