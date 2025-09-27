'use client'

import { Plus, TrendingUp } from 'lucide-react'

export function SignalTracker() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Signal Tracker
        </h3>
        <button className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
          <Plus className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-red-600 dark:text-red-400">C</span>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              AI Regulation Changes
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              2 hours ago
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">I</span>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Quantum Computing Breakthrough
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              5 hours ago
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-green-600 dark:text-green-400">P</span>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              Remote Work Policy Shift
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              1 day ago
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
