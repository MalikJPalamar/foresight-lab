'use client'

import { useState } from 'react'
import { Plus, Search, Filter, Edit, Trash2, Link as LinkIcon } from 'lucide-react'
import { useSignalStore } from '@/lib/store'
import type { ResearchNote } from '@/types'

const NOTE_TYPES = [
  { value: 'analysis', label: 'Analysis' },
  { value: 'synthesis', label: 'Synthesis' },
  { value: 'hypothesis', label: 'Hypothesis' },
  { value: 'validation', label: 'Validation' },
] as const

export function ResearchNotes() {
  const { signals, searchSignals } = useSignalStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string>('all')
  const [showForm, setShowForm] = useState(false)

  // Mock research notes data
  const [notes] = useState<ResearchNote[]>([
    {
      id: '1',
      userId: 'user1',
      title: 'AI Regulation Impact Analysis',
      content: 'Analysis of recent EU AI Act and its potential impact on tech industry signal patterns...',
      type: 'analysis',
      tags: ['AI', 'regulation', 'policy'],
      references: ['signal1', 'signal2'],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      userId: 'user1',
      title: 'Remote Work Trend Synthesis',
      content: 'Synthesizing signals from multiple sources about the future of remote work...',
      type: 'synthesis',
      tags: ['remote work', 'future of work'],
      references: ['signal3'],
      createdAt: new Date('2024-01-14'),
      updatedAt: new Date('2024-01-14'),
    },
  ])

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'all' || note.type === selectedType
    return matchesSearch && matchesType
  })

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Research Notes
        </h3>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Note</span>
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="all">All Types</option>
            {NOTE_TYPES.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {filteredNotes.map((note) => (
          <div key={note.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-gray-300 dark:hover:border-gray-600 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                  {note.title}
                </h4>
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="capitalize">{note.type}</span>
                  <span>{note.createdAt.toLocaleDateString()}</span>
                  {note.references.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <LinkIcon className="w-3 h-3" />
                      <span>{note.references.length} references</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 line-clamp-2">
              {note.content}
            </p>

            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {note.tags.map(tag => (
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

      {filteredNotes.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No research notes found
          </h4>
          <p className="text-gray-500 dark:text-gray-400">
            {searchQuery || selectedType !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Start building your research collection by adding your first note.'}
          </p>
        </div>
      )}
    </div>
  )
}
