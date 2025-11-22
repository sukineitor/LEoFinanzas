
export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CaseStudy {
  title: string;
  scenario: string;
  result: string;
  metric: string;
}

export interface ContentPoint {
  title: string;
  content: string;
  recommendation?: string;
  table?: TableData;
  caseStudy?: CaseStudy;
}

export interface Subsection {
  id: string;
  title: string;
  description: string;
  points: ContentPoint[];
}

export interface Section {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  subsections: Subsection[];
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of the correct option (0-3)
  explanation: string;
}
