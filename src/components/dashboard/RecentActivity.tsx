'use client'

import { Clock, MessageCircle, Plus, Target } from 'lucide-react'

export function RecentActivity() {
  const activities = [
    {
      type: 'signal',
      title: 'Added new signal',
      description: 'AI Regulation Changes in EU',
      time: '2 hours ago',
      icon: Plus,
      color: 'text-green-600 bg-green-100 dark:bg-green-900',
    },
    {
      type: 'dialogue',
      title: 'Socratic session completed',
      description: 'Discussed future of remote work',
      time: '5 hours ago',
      icon: MessageCircle,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900',
    },
    {
      type: 'scenario',
      title: 'Created new scenario',
      description: 'Post-Pandemic Office Evolution',
      time: '1 day ago',
      icon: Target,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900',
    },
    {
      type: 'learning',
      title: 'Completed module',
      description: 'Signal Detection and Analysis',
      time: '2 days ago',
      icon: Clock,
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900',
    },
  ]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Recent Activity
      </h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`w-8 h-8 ${activity.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <activity.icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {activity.title}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {activity.description}
              </div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                {activity.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
