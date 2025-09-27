'use client'

import { MessageCircle } from 'lucide-react'
import { useSocraticStore } from '@/lib/store'

export function SocraticDialogueButton() {
  const { startDialogue, isActive } = useSocraticStore()

  const handleStartDialogue = () => {
    startDialogue({
      currentModule: 'Signal Detection',
      progressLevel: 3,
      recentSignals: ['AI Regulation', 'Remote Work'],
      currentChallenges: ['Pattern Recognition'],
      learningGoals: ['Master CIPHER framework'],
      knowledgeGaps: ['Scenario Planning']
    })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Socratic Dialogue
      </h3>
      
      <div className="text-center">
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
          <MessageCircle className="w-8 h-8 text-blue-600 dark:text-blue-400" />
        </div>
        
        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          Challenge Your Thinking
        </h4>
        <p className="text-gray-500 dark:text-gray-400 mb-4 text-sm">
          Start a guided dialogue to deepen your understanding of strategic foresight concepts.
        </p>
        
        <button
          onClick={handleStartDialogue}
          disabled={isActive}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium"
        >
          {isActive ? 'Dialogue in Progress...' : 'Start Dialogue'}
        </button>
      </div>
    </div>
  )
}
