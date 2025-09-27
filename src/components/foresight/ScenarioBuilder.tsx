'use client'

import { useState } from 'react'
import { Plus, Target, Clock, Users, TrendingUp } from 'lucide-react'
import type { Scenario, ScenarioAction } from '@/types'

export function ScenarioBuilder() {
  const [scenarios] = useState<Scenario[]>([
    {
      id: '1',
      userId: 'user1',
      title: 'Post-Pandemic Office Evolution',
      description: 'How workplaces will transform after the pandemic',
      timeframe: '2-3 years',
      probability: 75,
      impact: 80,
      signals: ['signal1', 'signal2'],
      trends: ['remote work', 'digital transformation'],
      narrative: 'By 2025, the traditional office will be completely reimagined...',
      implications: [
        'Commercial real estate values will decline',
        'Remote work tools will become essential infrastructure',
        'Company culture will be redefined around digital interactions'
      ],
      actions: [
        {
          id: '1',
          description: 'Invest in remote collaboration tools',
          priority: 'high',
          timeframe: 'immediate',
          resources: ['budget', 'training'],
          successMetrics: ['employee satisfaction', 'productivity metrics']
        }
      ],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-10'),
    }
  ])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Scenario Planning
        </h3>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Scenario</span>
        </button>
      </div>

      <div className="space-y-6">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {scenario.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {scenario.description}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {scenario.timeframe}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Timeframe</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600 dark:text-green-400">
                      {scenario.probability}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Probability</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {scenario.impact}%
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Impact</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {scenario.signals.length}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">Signals</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Narrative */}
              <div>
                <h5 className="font-medium text-gray-900 dark:text-white mb-2">Scenario Narrative</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700 p-3 rounded">
                  {scenario.narrative}
                </p>
              </div>

              {/* Implications */}
              <div>
                <h5 className="font-medium text-gray-900 dark:text-white mb-2">Key Implications</h5>
                <ul className="space-y-2">
                  {scenario.implications.map((implication, index) => (
                    <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{implication}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions */}
            {scenario.actions.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h5 className="font-medium text-gray-900 dark:text-white mb-3">Recommended Actions</h5>
                <div className="space-y-3">
                  {scenario.actions.map((action) => (
                    <div key={action.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h6 className="font-medium text-gray-900 dark:text-white">
                          {action.description}
                        </h6>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          action.priority === 'high' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                          action.priority === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                          'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        }`}>
                          {action.priority}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-300">
                        <div>
                          <strong>Timeframe:</strong> {action.timeframe}
                        </div>
                        <div>
                          <strong>Resources:</strong> {action.resources.join(', ')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {scenarios.length === 0 && (
        <div className="text-center py-12">
          <Target className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No scenarios created yet
          </h4>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Start building future scenarios based on your signal analysis.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium">
            Create First Scenario
          </button>
        </div>
      )}
    </div>
  )
}
