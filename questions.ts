export interface Question {
  id: string;
  category: 'company' | 'revenue' | 'pillar2' | 'pillar3' | 'pillar4' | 'capital';
  question: string;
  type: 'radio' | 'text' | 'email' | 'select' | 'year';
  options?: { value: string; label: string; score: number }[];
  placeholder?: string;
  required?: boolean;
}

export const questions: Question[] = [
  // Company Information
  {
    id: 'q1',
    category: 'company',
    question: 'Company Name',
    type: 'text',
    placeholder: 'Enter your company name',
    required: true,
  },
  {
    id: 'q2',
    category: 'company',
    question: 'Owner Name',
    type: 'text',
    placeholder: 'Enter owner name',
    required: true,
  },
  {
    id: 'q3',
    category: 'company',
    question: 'Branded Email',
    type: 'email',
    placeholder: 'email@yourcompany.com',
    required: true,
  },
  {
    id: 'q4',
    category: 'company',
    question: 'Location',
    type: 'text',
    placeholder: 'City, State/Country',
    required: true,
  },
  {
    id: 'q5',
    category: 'company',
    question: 'Industry',
    type: 'text',
    placeholder: 'e.g., Retail, Technology, Healthcare',
    required: true,
  },
  {
    id: 'q6',
    category: 'company',
    question: 'Year of First Sale',
    type: 'year',
    placeholder: 'YYYY',
    required: true,
  },
  {
    id: 'q7',
    category: 'capital',
    question: 'Do you believe your company is ready for capital today?',
    type: 'radio',
    options: [
      { value: 'yes', label: 'Yes', score: 5 },
      { value: 'no', label: 'No', score: 0 },
      { value: 'unsure', label: 'Not Sure', score: 2 },
    ],
  },

  // Pillar 1 - REVENUE CONSISTENCY
  {
    id: 'q8',
    category: 'revenue',
    question: 'How many days per week does your company generate revenue?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) 0-1 days', score: 1 },
      { value: 'b', label: 'B) 2-3 days', score: 3 },
      { value: 'c', label: 'C) 4-5 days', score: 7 },
      { value: 'd', label: 'D) 6-7 days', score: 10 },
    ],
  },
  {
    id: 'q9',
    category: 'revenue',
    question: 'How consistently do you track your revenue?',
    type: 'radio',
    options: [
      { value: 'a', label: "A) I don't track it", score: 0 },
      { value: 'b', label: 'B) Occasionally', score: 3 },
      { value: 'c', label: 'C) Weekly', score: 7 },
      { value: 'd', label: 'D) Daily or automatically', score: 10 },
    ],
  },
  {
    id: 'q10',
    category: 'revenue',
    question: 'Can you identify revenue trends over the last 90 days?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No visibility', score: 0 },
      { value: 'b', label: 'B) Limited visibility', score: 3 },
      { value: 'c', label: 'C) Some visibility', score: 7 },
      { value: 'd', label: 'D) Clear trends', score: 10 },
    ],
  },
  {
    id: 'q11',
    category: 'pillar2',
    question: 'Do you know your break-even point?',
    type: 'radio',
    options: [
      {value: 'a', label: 'No', score: 0},
      {value: 'b', label: 'Rough estimate', score: 3},
      {value: 'c', label: 'Mostly accurate', score : 7},
      {value: 'd', label: 'Clearly defined', score: 10}
    ],
  },
  {
    id: 'q12',
    category: 'pillar2',
    question: 'What % of your offerings follow consistent pricing?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) 0–25%', score: 0 },
      { value: 'b', label: 'B) 26–50%', score: 3 },
      { value: 'c', label: 'C) 51–75%', score: 7 },
      { value: 'd', label: 'D) 76–100%', score: 10 },
    ],
  },
  {
    id: 'q13',
    category: 'pillar2',
    question: 'Do you have a defined pricing structure?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No', score: 0 },
      { value: 'b', label: 'B) Informal', score: 3 },
      { value: 'c', label: 'C) Mostly defined', score: 7 },
      { value: 'd', label: 'D) Clearly structured', score: 10 },
    ],
  },

  // Pillar 3 - FINANCIAL DISCIPLINE
  {
    id: 'q14',
    category: 'pillar3',
    question: 'Do you maintain a financial summary (income, expenses, profit)?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No', score: 0 },
      { value: 'b', label: 'B) Occasionally', score: 3 },
      { value: 'c', label: 'C) Monthly', score: 7 },
      { value: 'd', label: 'D) Consistently updated', score: 10 },
    ],
  },
  {
    id: 'q15',
    category: 'pillar3',
    question: 'Have you filed taxes for this company?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No', score: 0 },
      { value: 'b', label: 'B) Not consistently', score: 3 },
      { value: 'c', label: 'C) Yes, but delayed', score: 7 },
      { value: 'd', label: 'D) Yes, consistently', score: 10 },
    ],
  },
  {
    id: 'q16',
    category: 'pillar3',
    question: "How often do you review your company's financial performance?",
    type: 'radio',
    options: [
      { value: 'a', label: 'A) Rarely', score: 0 },
      { value: 'b', label: 'B) Occasionally', score: 3 },
      { value: 'c', label: 'C) Monthly', score: 7 },
      { value: 'd', label: 'D) Weekly or more', score: 10 },
    ],
  },

  // Pillar 4 - OPERATIONAL STRUCTURE
  {
    id: 'q17',
    category: 'pillar4',
    question: 'Do you have a dedicated business bank account?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No', score: 0 },
      { value: 'b', label: 'B) Recently opened', score: 3 },
      { value: 'c', label: 'C) Yes, but inconsistently used', score: 7 },
      { value: 'd', label: 'D) Yes, consistently used', score: 10 },
    ],
  },
  {
    id: 'q18',
    category: 'pillar4',
    question: 'Are your company records organized and accessible?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No', score: 0 },
      { value: 'b', label: 'B) Somewhat', score: 3 },
      { value: 'c', label: 'C) Mostly', score: 7 },
      { value: 'd', label: 'D) Fully structured', score: 10 },
    ],
  },
  {
    id: 'q19',
    category: 'pillar4',
    question: 'Which of the following are in place?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) None', score: 0 },
      { value: 'b', label: 'B) EIN, Registered entity', score: 3 },
      { value: 'c', label: 'C) Registered entity, EIN, company bank account, payroll account, company taxes', score: 7 },
      { value: 'd', label: 'D) Registered entity, EIN, company bank account, payroll account, company taxes, personal bank account, personal taxes', score: 10 },
    ],
  },

  // CAPITAL EXPERIENCE & OBLIGATIONS
  {
    id: 'q20',
    category: 'capital',
    question: 'When was the last time you applied for a loan (business or personal)?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) Never applied', score: 0 },
      { value: 'b', label: 'B) Over 2 years ago', score: 3 },
      { value: 'c', label: 'C) Within the last 12–24 months', score: 7 },
      { value: 'd', label: 'D) Within the last 12 months', score: 10 },
    ],
  },
  {
    id: 'q21',
    category: 'capital',
    question: 'Do you currently have active loans in your company?',
    type: 'radio',
    options: [
      { value: 'a', label: 'A) No active loans', score: 0 },
      { value: 'b', label: 'B) Yes, but minimal and manageable', score: 5 },
      { value: 'c', label: 'C) Yes, structured and performing as agreed', score: 10 },
      { value: 'd', label: 'D) Yes, but currently strained or unclear', score: 3 },
    ],
  },

];
