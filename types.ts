export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface LessonContent {
  title: string;
  content: string; // Markdown format
  keyTakeaways: string[];
  quiz: QuizQuestion;
}

export interface DayModule {
  day: number;
  title: string;
  isLocked: boolean;
  isCompleted: boolean;
  content?: LessonContent; // Content can be pre-loaded or fetched
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  mood: 'Tenang' | 'Cemas' | 'Marah' | 'Serakah' | 'Takut' | 'Percaya Diri' | 'Bosan';
  tradeResult: 'Big Win' | 'Small Win' | 'Breakeven' | 'Small Loss' | 'Big Loss' | 'No Trade';
  notes: string;
}

export interface IronRule {
  id: string;
  text: string;
  createdAt: string;
}

export interface TimeCapsule {
  id: string;
  message: string;
  createdDate: string;
  unlockDate: string; // ISO String
  isLocked: boolean;
  context: 'Profit' | 'Loss';
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  COURSE = 'COURSE',
  LESSON = 'LESSON',
  THERAPIST = 'THERAPIST',
  JOURNAL = 'JOURNAL',
  SOS = 'SOS',
  RULES = 'RULES',
  RITUAL = 'RITUAL',
  SIMULATOR = 'SIMULATOR',
  CAPSULE = 'CAPSULE',
}