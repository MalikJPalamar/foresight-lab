'use client'

import { useState } from 'react'
import { Brain, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { useSignalStore } from '@/lib/store'
import type { Signal } from '@/types'

interface PatternInsight {
  id: string
  type: 'trend' | 'contradiction' | 'emerging' | 'declining'
  title: string
  description: string
  confidence: number
  signals: string[]
  timeframe: string
  impact: 'low' | 'medium' | 'high' | 'critical'
  status: 'new' | 'validating' | 'confirmed' | 'rejected'
}

export function PatternRecognition() {
  const { signals } = useSignalStore()
  const [selectedSignals, setSelectedSignals] = useState<string[]>([])
  const [insights] = useState<PatternInsight[]>([
    {
      id: '1',
      type: 'emerging',
      title: 'AI Regulation Acceleration',
      description: 'Multiple signals indicate rapidly increasing AI regulation across major markets',
      confidence: 85,
      signals: ['signal1', 'signal2', 'signal3'],
      timeframe: '6-12 months',
      impact: 'critical',
      status: 'validating'
    },
    {
      id: '2',
      type: 'trend',
      title: 'Remote Work Maturation',
      description: 'Remote work policies are stabilizing with hybrid models becoming standard',
      confidence: 72,
      signals: ['signal4', 'signal5'],
      timeframe: '12-18 months',
      impact: 'high',
      status: 'confirmed'
    },
    {
      id: '3',
      type: 'contradiction',
      title: 'Economic Signal Conflict',
      description: 'Contradictory signals between inflation data and consumer spending patterns',
      confidence: 68,
      signals: ['signal6', 'signal7'],
      timeframe: '3-6 months',
      impact: 'medium',
      status: 'new'
    }
  ])

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'emerging': return Brain
      case 'trend': return TrendingUp
      case 'contradiction': return AlertTriangle
      default: return CheckCircle
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'emerging': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'trend': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'contradiction': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'validating': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          AI Pattern Recognition
        </h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            AI Analysis Active
          </span>
        </div>
      </div>

      {/* Signal Selection */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Selected Signals for Analysis</h4>
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedSignals.length > 0 ? (
            selectedSignals.map(signalId => {
              const signal = signals.find(s => s.id === signalId)
              return signal ? (
                <span
                  key={signalId}
                  className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                >
                  {signal.title}
                  <button
                    onClick={() => setSelectedSignals(prev => prev.filter(id => id !== signalId))}
                    className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
                  >
                    ×
                  </button>
                </span>
              ) : null
            })
          ) : (
            <div className="text-center py-4 w-full border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <Brain className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Select signals to analyze patterns
              </p>
            </div>
          )}
        </div>

        <button className="w-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-medium flex items-center justify-center space-x-2">
          <Brain className="w-4 h-4" />
          <span>Analyze Selected Signals</span>
        </button>
      </div>

      {/* Pattern Insights */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900 dark:text-white">AI-Generated Insights</h4>

        {insights.map((insight) => {
          const IconComponent = getInsightIcon(insight.type)
          return (
            <div key={insight.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-900 dark:text-white">
                      {insight.title}
                    </h5>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {insight.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end space-y-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(insight.status)}`}>
                    {insight.status}
                  </span>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {insight.confidence}% confidence
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full ${getImpactColor(insight.impact)}`}>
                      {insight.impact} impact
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {insight.timeframe}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    {insight.signals.length} signals
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${getInsightColor(insight.type)}`}>
                    {insight.type}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Last updated: {new Date().toLocaleDateString()}
                </div>
                <div className="flex space-x-2">
                  <button className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
                    Validate
                  </button>
                  <button className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 text-sm font-medium">
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pattern Analysis Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">Analysis Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {insights.length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Total Insights</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {insights.filter(i => i.status === 'confirmed').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Confirmed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {insights.filter(i => i.status === 'validating').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Validating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {insights.filter(i => i.impact === 'critical').length}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Critical Impact</div>
          </div>
        </div>
      </div>
    </div>
  )
}
