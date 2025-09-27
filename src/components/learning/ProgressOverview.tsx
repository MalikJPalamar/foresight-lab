'use client'

import { TrendingUp, Target, Award } from 'lucide-react'

export function ProgressOverview() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Learning Progress
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Module Progress
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              3 of 5 modules completed
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Signal Detection
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              24 signals captured this week
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
            <Award className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Achievements
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              5 milestones reached
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
