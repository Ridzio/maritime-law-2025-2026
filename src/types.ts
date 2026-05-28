export interface Question {
  id: number;
  question: string;
  options: string[];
  correctOption: string; // 'A' | 'B' | 'C' | 'D'
  hint: string;
  explanation: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  selectedAnswers: { [key: number]: string }; // Map of question index -> selected option ('A', 'B', etc.)
  showHint: boolean;
  isConfirmed: boolean; // Has the user clicked "Confirm" or chosen?
  isFinished: boolean;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
