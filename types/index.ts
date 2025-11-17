export interface Question {
  id: string;
  type: 'text' | 'email' | 'select' | 'textarea';
  label: string;
  required: boolean;
  options?: string[]; // for select type
}
export interface Form {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  createdAt: string;
  responseCount: number;
}
export interface Response {
  id: string;
  formId: string;
  answers: Record<string, string>;
  submittedAt: string;
}
export interface FormContextType {
  forms: Form[];
  responses: Response[];
  addForm: (form: Omit<Form, 'id' | 'createdAt' | 'responseCount'>) => void;
  addResponse: (response: Omit<Response, 'id' | 'submittedAt'>) => void;
  getFormById: (id: string) => Form | undefined;
  getResponsesByFormId: (formId: string) => Response[];
}