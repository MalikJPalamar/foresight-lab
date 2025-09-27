'use client'

import { useState } from 'react'
import { Edit, Trash2, ExternalLink, Filter, Search } from 'lucide-react'
import { useSignalStore } from '@/lib/store'
import type { Signal } from '@/types'

const SIGNAL_TYPE_LABELS = {
  contradiction: { label: 'Contradiction', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
  inflection: { label: 'Inflection', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  practice: { label: 'Practice', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  hack: { label: 'Hack', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
  extreme: { label: 'Extreme', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
  rarity: { label: 'Rarity', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
}

const CONFIDENCE_LABELS = {
  1: 'Very Low',
  2: 'Low', 
  3: 'Medium',
  4: 'High',
  5: 'Very High'
}

const IMPACT_LABELS = {
  1: 'Minimal',
  2: 'Low',
  3: 'Moderate',
  4: 'High',
  5: 'Transformational'
}

export function SignalList() {
  const { signals, isLoading, error, deleteSignal, searchSignals } = useSignalStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null)

  const filteredSignals = signals.filter(signal => {
    const matchesSearch = signal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         signal.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === 'all' || signal.signalType === typeFilter
    return matchesSearch && matchesType
  })

  const handleDelete = async (id: string) => {
    try {
      await deleteSignal(id)
      setShowDeleteConfirm(null)
    } catch (error) {
      console.error('Failed to delete signal:', error)
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Signal Database
        </h3>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          {filteredSignals.length} of {signals.length} signals
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search signals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Types</option>
            {Object.entries(SIGNAL_TYPE_LABELS).map(([value, config]) => (
              <option key={value} value={value}>
                {config.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600 dark:text-gray-400">Loading signals...</span>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* Signals List */}
      <div className="space-y-4">
        {filteredSignals.map((signal) => (
          <div key={signal.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {signal.title}
                  </h4>
                  <span className={`px-2 py-1 text-xs rounded-full ${SIGNAL_TYPE_LABELS[signal.signalType].color}`}>
                    {SIGNAL_TYPE_LABELS[signal.signalType].label}
                  </span>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-3">
                  {signal.description}
                </p>

                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <span><strong>Source:</strong> {signal.source}</span>
                  <span><strong>Confidence:</strong> {CONFIDENCE_LABELS[signal.confidence]}</span>
                  <span><strong>Impact:</strong> {IMPACT_LABELS[signal.impact]}</span>
                  <span><strong>Timeframe:</strong> {signal.timeframe.replace('_', ' ')}</span>
                </div>

                {signal.url && (
                  <a
                    href={signal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>View Source</span>
                  </a>
                )}
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <Edit className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(signal.id)}
                  className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {signal.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {signal.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredSignals.length === 0 && !isLoading && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            {searchQuery || typeFilter !== 'all' ? 'No signals match your criteria' : 'No signals captured yet'}
          </h4>
          <p className="text-gray-500 dark:text-gray-400">
            {searchQuery || typeFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Start building your signal database by adding your first signal.'}
          </p>
        </div>
      )}

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Delete Signal
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Are you sure you want to delete this signal? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
