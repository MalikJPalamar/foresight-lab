'use client'

import { Calendar, Clock, CheckCircle } from 'lucide-react'
import type { DailyCheckin } from '@/types'

interface DailyCheckinCardProps {
  checkin: DailyCheckin | null
}

export function DailyCheckinCard({ checkin }: DailyCheckinCardProps) {
  const today = new Date().toDateString()
  const isToday = checkin?.date.toDateString() === today

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Daily Check-in
        </h3>
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {new Date().toLocaleDateString()}
          </span>
        </div>
      </div>

      {checkin && isToday ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">Completed today!</span>
          </div>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {checkin.mood}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Mood</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {checkin.energy}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Energy</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {checkin.focus}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Focus</div>
            </div>
          </div>

          {checkin.reflection && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {checkin.reflection}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Ready for your daily check-in?
          </h4>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Take a moment to reflect on your progress and capture any new signals.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium">
            Start Check-in
          </button>
        </div>
      )}
    </div>
  )
}
