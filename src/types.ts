export interface Pillar {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: string; // Lucide icon name
  color: string; // Tailwind color class
}

export interface ThreatFactor {
  id: string;
  title: string;
  description: string;
  riskLevel: 'Cao' | 'Trung bình' | 'Thấp' | 'High' | 'Medium' | 'Low';
  vietnamStance: string;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  role: string;
  category: 'vietnam' | 'un' | 'global';
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Signature {
  name: string;
  location: string;
  message?: string;
  timestamp: string;
}
