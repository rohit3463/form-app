export type QuestionType = 'yes/no' | 'mcq' | 'multiselect';

export interface Option {
  text: string;
  requiresInput?: boolean;
  inputPlaceholder?: string;
}

export interface Question {
  questionNumber: number;
  questionText: string;
  questionType: QuestionType;
  options: Option[];
}

export interface FormTemplate {
  title: string;
  questions: Question[];
}

export interface Answer {
  questionNumber: number;
  selectedOptions: string[];
  additionalInputs?: { [optionText: string]: string };
}

export interface FormSubmission {
  id: string;
  submittedAt: string;
  answers: Answer[];
  synced: boolean;
}
