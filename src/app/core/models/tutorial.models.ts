export type LessonLevel = 'inicial' | 'intermedio' | 'avanzado';

export interface LessonSection {
  heading: string;
  body: string[];
  code?: {
    language: 'typescript' | 'html' | 'css' | 'bash' | 'json';
    title: string;
    content: string;
  };
  list?: string[];
}

export interface LessonReference {
  label: string;
  url: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: LessonLevel;
  estimatedMinutes: number;
  objectives: string[];
  prerequisites: string[];
  sections: LessonSection[];
  relatedFeatures: string[];
  references: LessonReference[];
  order: number;
  demo?: string;
}
