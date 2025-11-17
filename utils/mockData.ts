import { Form, Response } from '../types';
export const initialForms: Form[] = [{
  id: '1',
  title: 'Customer Feedback Survey',
  description: 'Help us improve our service by sharing your feedback',
  createdAt: '2024-01-15T10:00:00Z',
  responseCount: 45,
  questions: [{
    id: 'q1',
    type: 'text',
    label: 'What is your name?',
    required: true
  }, {
    id: 'q2',
    type: 'email',
    label: 'Email address',
    required: true
  }, {
    id: 'q3',
    type: 'select',
    label: 'How satisfied are you with our service?',
    required: true,
    options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied']
  }, {
    id: 'q4',
    type: 'textarea',
    label: 'Additional comments',
    required: false
  }]
}, {
  id: '2',
  title: 'Event Registration',
  description: 'Register for our upcoming tech conference',
  createdAt: '2024-01-20T14:30:00Z',
  responseCount: 28,
  questions: [{
    id: 'q1',
    type: 'text',
    label: 'Full Name',
    required: true
  }, {
    id: 'q2',
    type: 'email',
    label: 'Email',
    required: true
  }, {
    id: 'q3',
    type: 'select',
    label: 'Ticket Type',
    required: true,
    options: ['Early Bird', 'Regular', 'VIP']
  }]
}];
export const initialResponses: Response[] = [{
  id: 'r1',
  formId: '1',
  answers: {
    q1: 'John Doe',
    q2: 'john@example.com',
    q3: 'Very Satisfied',
    q4: 'Great service, keep it up!'
  },
  submittedAt: '2024-01-16T09:15:00Z'
}, {
  id: 'r2',
  formId: '1',
  answers: {
    q1: 'Jane Smith',
    q2: 'jane@example.com',
    q3: 'Satisfied',
    q4: 'Good overall experience'
  },
  submittedAt: '2024-01-16T11:30:00Z'
}, {
  id: 'r3',
  formId: '1',
  answers: {
    q1: 'Bob Wilson',
    q2: 'bob@example.com',
    q3: 'Very Satisfied',
    q4: ''
  },
  submittedAt: '2024-01-17T14:20:00Z'
}, {
  id: 'r4',
  formId: '2',
  answers: {
    q1: 'Alice Johnson',
    q2: 'alice@example.com',
    q3: 'Early Bird'
  },
  submittedAt: '2024-01-21T10:00:00Z'
}];