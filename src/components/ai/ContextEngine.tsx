'use client'

import { useState, useEffect } from 'react'
import { Brain, Zap, Target, BookOpen, MessageSquare, BarChart3 } from 'lucide-react'
import { useAuthStore, useLearningStore, useSignalStore } from '@/lib/store'
import type { AIPromptContext } from '@/types'

interface ContextModule {
  id: string
  name: string
  description: string
  icon: any
  status: 'active' | 'inactive' | 'processing'
  lastUsed?: Date
  usage: number
}

export function ContextEngine() {
  const { user } = useAuthStore()
  const { todaysCheckin, streakDays } = useLearningStore()
  const { signals } = useSignalStore()
  
  const [contextModules] = useState<ContextModule[]>([
    {
      id: 'learning',
      name: 'Learning Context',
      description: 'Personalized learning prompts based on progress',
      icon: BookOpen,
      status: 'active',
      lastUsed: new Date(),
      usage: 45
    },
    {
      id: 'research',
      name: 'Research Assistant',
      description: 'AI-powered signal analysis and pattern recognition',
      icon: Brain,
      status: 'active',
      lastUsed: new Date(Date.now() - 2 * 60 * 60 * 1000),
      usage: 32
    },
    {
      id: 'socratic',
      name: 'Socratic Tutor',
      description: 'Guided questioning for deeper understanding',
      icon: MessageSquare,
      status: 'active',
      lastUsed: new Date(Date.now() - 30 * 60 * 1000),
      usage: 28
    },
    {
      id: 'analytics',
      name: 'Insight Engine',
      description: 'Advanced analytics and trend prediction',
      icon: BarChart3,
      status: 'processing',
      usage: 15
    },
    {
      id: 'strategy',
      name: 'Strategy Advisor',
      description: 'Strategic decision support and recommendations',
      icon: Target,
      status: 'inactive',
      usage: 8
    },
    {
      id: 'foresight',
      name: 'Foresight Engine',
      description: 'Long-term trend analysis and future scenarios',
      icon: Zap,
      status: 'active',
      lastUsed: new Date(Date.now() - 4 * 60 * 60 * 1000),
      usage: 22
    }
  ])

  const [currentContext, setCurrentContext] = useState<AIPromptContext | null>(null)

  useEffect(() => {
    // Generate dynamic context based on user data
    if (user && todaysCheckin && signals.length > 0) {
      const context: AIPromptContext = {
        userProgress: {
          currentModule: 'Signal Detection',
          completedModules: ['FTI Basics', 'Trend Analysis'],
          skillLevel: Math.floor(streakDays / 7) + 1,
          streakDays
        },
        recentActivity: {
          signalsLastWeek: signals.filter(s => {
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
            return s.createdAt >= weekAgo
          }).length,
          reflectionsLastWeek: 5,
          avgEngagement: 85
        },
        currentFocus: {
          learningGoals: ['Master CIPHER framework', 'Improve signal quality'],
          researchTopics: ['AI regulation', 'Remote work evolution'],
          projectGoals: ['Complete scenario planning module']
        },
        knowledgeGaps: ['Advanced scenario modeling', 'Statistical trend analysis'],
        preferences: user.preferences
      }
      setCurrentContext(context)
    }
  }, [user, todaysCheckin, signals, streakDays])

  const generateContextPrompt = (moduleId: string) => {
    if (!currentContext) return ''

    const baseContext = `You are an AI assistant specialized in Strategic Foresight methodology. 
User Context: ${JSON.stringify(currentContext, null, 2)}

Current Module: ${moduleId}
Focus on providing guidance that builds on the user's existing knowledge and addresses their identified gaps.`

    return baseContext
  }

  const activeModules = contextModules.filter(m => m.status === 'active')
  const processingModules = contextModules.filter(m => m.status === 'processing')

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Context Engine
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {activeModules.length} active
          </span>
        </div>
      </div>

      {/* Context Overview */}
      {currentContext && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
            Current Context Summary
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-blue-700 dark:text-blue-300">Skill Level:</span>
              <div className="font-medium text-blue-900 dark:text-blue-100">
                {currentContext.userProgress.skillLevel}
              </div>
            </div>
            <div>
              <span className="text-blue-700 dark:text-blue-300">Streak:</span>
              <div className="font-medium text-blue-900 dark:text-blue-100">
                {currentContext.userProgress.streakDays} days
              </div>
            </div>
            <div>
              <span className="text-blue-700 dark:text-blue-300">Signals:</span>
              <div className="font-medium text-blue-900 dark:text-blue-100">
                {currentContext.recentActivity.signalsLastWeek} this week
              </div>
            </div>
            <div>
              <span className="text-blue-700 dark:text-blue-300">Engagement:</span>
              <div className="font-medium text-blue-900 dark:text-blue-100">
                {currentContext.recentActivity.avgEngagement}%
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Context Modules */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900 dark:text-white">AI Context Modules</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contextModules.map((module) => (
            <div
              key={module.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    module.status === 'active' ? 'bg-green-100 dark:bg-green-900' :
                    module.status === 'processing' ? 'bg-yellow-100 dark:bg-yellow-900' :
                    'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    <module.icon className={`w-5 h-5 ${
                      module.status === 'active' ? 'text-green-600 dark:text-green-400' :
                      module.status === 'processing' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-gray-600 dark:text-gray-400'
                    }`} />
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 dark:text-white">
                      {module.name}
                    </h5>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {module.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end space-y-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    module.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                    module.status === 'processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                    'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  }`}>
                    {module.status}
                  </span>
                  {module.lastUsed && (
                    <span className="text-xs text-gray-400">
                      {Math.floor((Date.now() - module.lastUsed.getTime()) / (1000 * 60 * 60))}h ago
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Usage: {module.usage} interactions
                </div>
                <button
                  onClick={() => {
                    const prompt = generateContextPrompt(module.id)
                    console.log('Generated context prompt:', prompt)
                    // TODO: Send to AI service
                  }}
                  className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium"
                >
                  Use Context →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Context Generation */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Dynamic Context Generation</h4>
        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Personalized Learning Path
            </span>
            <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
              Generate New Context
            </button>
          </div>
          
          {currentContext && (
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 dark:text-gray-400">Current Module:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {currentContext.userProgress.currentModule}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 dark:text-gray-400">Knowledge Gaps:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {currentContext.knowledgeGaps.join(', ')}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 dark:text-gray-400">Focus Areas:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {currentContext.currentFocus.learningGoals.join(', ')}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
