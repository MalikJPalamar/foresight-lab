// Core user types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: Date
  updatedAt: Date
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  notifications: boolean
  dashboardLayout: 'default' | 'compact' | 'detailed'
  learningReminders: boolean
  weeklyReports: boolean
}

// Learning system types
export interface LearningSession {
  id: string
  userId: string
  sessionType: 'daily_checkin' | 'socratic_dialogue' | 'module_review' | 'assessment'
  startTime: Date
  endTime?: Date
  completed: boolean
  metadata: Record<string, any>
}

export interface DailyCheckin {
  id: string
  userId: string
  date: Date
  responses: CheckinResponse[]
  mood: 1 | 2 | 3 | 4 | 5
  energy: 1 | 2 | 3 | 4 | 5
  focus: 1 | 2 | 3 | 4 | 5
  reflection?: string
  completed: boolean
}

export interface CheckinResponse {
  questionId: string
  question: string
  response: string
  category: 'signal' | 'reflection' | 'planning' | 'assessment'
}

export interface LearningMilestone {
  id: string
  userId: string
  milestoneType: 'module_complete' | 'streak_achieved' | 'skill_mastered' | 'project_complete'
  title: string
  description: string
  achievedAt: Date
  metadata: Record<string, any>
}

export interface DailyReflection {
  id: string
  userId: string
  date: Date
  content: string
  mood: 1 | 2 | 3 | 4 | 5
  tags: string[]
  insights: string[]
  challenges: string[]
  wins: string[]
}

// Socratic dialogue types
export interface SocraticSession {
  id: string
  userId: string
  startTime: Date
  endTime?: Date
  context: LearningContext
  messages: SocraticMessage[]
  completed: boolean
  insights: string[]
}

export interface SocraticMessage {
  id: string
  sessionId: string
  type: 'question' | 'response' | 'clarification' | 'insight'
  content: string
  timestamp: Date
  metadata?: Record<string, any>
}

export interface LearningContext {
  currentModule: string
  progressLevel: number
  recentSignals: string[]
  currentChallenges: string[]
  learningGoals: string[]
  knowledgeGaps: string[]
}

// Signal and research types
export interface Signal {
  id: string
  userId: string
  title: string
  description: string
  source: string
  url?: string
  signalType: 'contradiction' | 'inflection' | 'practice' | 'hack' | 'extreme' | 'rarity'
  confidence: 1 | 2 | 3 | 4 | 5
  impact: 1 | 2 | 3 | 4 | 5
  timeframe: 'immediate' | 'short_term' | 'medium_term' | 'long_term'
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface ResearchNote {
  id: string
  userId: string
  title: string
  content: string
  type: 'analysis' | 'synthesis' | 'hypothesis' | 'validation'
  tags: string[]
  references: string[] // Signal IDs or other note IDs
  createdAt: Date
  updatedAt: Date
}

export interface Trend {
  id: string
  userId: string
  name: string
  description: string
  signals: string[] // Signal IDs
  confidence: number
  trajectory: 'accelerating' | 'steady' | 'decelerating' | 'volatile'
  timeframe: string
  impact: 'low' | 'medium' | 'high' | 'transformational'
  createdAt: Date
  updatedAt: Date
}

// Foresight tools types
export interface Scenario {
  id: string
  userId: string
  title: string
  description: string
  timeframe: string
  probability: number
  impact: number
  signals: string[]
  trends: string[]
  narrative: string
  implications: string[]
  actions: ScenarioAction[]
  createdAt: Date
  updatedAt: Date
}

export interface ScenarioAction {
  id: string
  description: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  timeframe: string
  resources: string[]
  successMetrics: string[]
}

export interface TimeCone {
  id: string
  userId: string
  title: string
  description: string
  horizons: TimeHorizon[]
  createdAt: Date
  updatedAt: Date
}

export interface TimeHorizon {
  timeframe: string
  range: string
  certainty: number
  keyFactors: string[]
  actions: string[]
  milestones: string[]
}

// R&D project types
export interface Sprint {
  id: string
  userId: string
  name: string
  description: string
  startDate: Date
  endDate: Date
  status: 'planning' | 'active' | 'completed' | 'cancelled'
  goals: string[]
  hypotheses: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Hypothesis {
  id: string
  sprintId: string
  title: string
  description: string
  status: 'proposed' | 'testing' | 'validated' | 'invalidated'
  validationCriteria: string[]
  testResults?: HypothesisTest
  createdAt: Date
  updatedAt: Date
}

export interface HypothesisTest {
  testMethod: string
  data: Record<string, any>
  results: Record<string, any>
  conclusion: string
  confidence: number
}

// Analytics types
export interface LearningMetrics {
  userId: string
  date: Date
  sessionDuration: number
  modulesCompleted: number
  engagementScore: number
  streakDays: number
  totalSignals: number
  avgSignalQuality: number
}

export interface SignalMetrics {
  userId: string
  date: Date
  signalsDetected: number
  signalTypes: Record<string, number>
  avgConfidence: number
  sourcesUsed: string[]
}

export interface UsageMetrics {
  userId: string
  date: Date
  featureUsed: string
  duration: number
  success: boolean
  metadata?: Record<string, any>
}

// API response types
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface SignalForm {
  title: string
  description: string
  source: string
  url?: string
  signalType: Signal['signalType']
  confidence: number
  impact: number
  timeframe: string
  tags: string[]
}

export interface ReflectionForm {
  content: string
  mood: number
  tags: string[]
  insights: string[]
  challenges: string[]
  wins: string[]
}

// Context types for AI integration
export interface AIPromptContext {
  userProgress: {
    currentModule: string
    completedModules: string[]
    skillLevel: number
    streakDays: number
  }
  recentActivity: {
    signalsLastWeek: number
    reflectionsLastWeek: number
    avgEngagement: number
  }
  currentFocus: {
    learningGoals: string[]
    researchTopics: string[]
    projectGoals: string[]
  }
  knowledgeGaps: string[]
  preferences: UserPreferences
}

// Error types
export interface AppError {
  code: string
  message: string
  details?: Record<string, any>
}

// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

export interface LoadingState {
  isLoading: boolean
  error?: string | null
}

// Utility types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
