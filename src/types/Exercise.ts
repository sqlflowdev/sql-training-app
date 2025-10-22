export interface Exercise {
  id: number;
  title: string;
  difficulty: 'intermediate' | 'advanced' | 'expert';
  category: string;
  description: string;
  problem: string;
  expectedResult: string;
  solution: string;
  explanation: {
    why: string;
    how: string;
    when: string;
    alternatives?: string;
    performance?: string;
  };
  concepts: string[];
  tables: string[];
  hints?: string[];
  stepByStep?: {
    step: number;
    title: string;
    code: string;
    explanation: string;
  }[];
}