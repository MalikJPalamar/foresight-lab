'use client'

import { Flame } from 'lucide-react'

interface LearningStreakProps {
  streakDays: number
}

export function LearningStreak({ streakDays }: LearningStreakProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
      <div className="flex items-center">
        <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
          <Flame className="w-6 h-6 text-orange-600 dark:text-orange-400" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Learning Streak</p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">{streakDays} days</p>
        </div>
      </div>
    </div>
  )
}
