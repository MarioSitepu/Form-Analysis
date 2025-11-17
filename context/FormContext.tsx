'use client'

import React, { useState, createContext, useContext, ReactNode } from 'react'
import { Form, Response, FormContextType } from '../types'
import { initialForms, initialResponses } from '../utils/mockData'

const FormContext = createContext<FormContextType | undefined>(undefined)

export function FormProvider({
  children
}: {
  children: ReactNode
}) {
  const [forms, setForms] = useState<Form[]>(initialForms)
  const [responses, setResponses] = useState<Response[]>(initialResponses)

  const addForm = (formData: Omit<Form, 'id' | 'createdAt' | 'responseCount'>) => {
    const newForm: Form = {
      ...formData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      responseCount: 0
    }
    setForms([...forms, newForm])
  }

  const addResponse = (responseData: Omit<Response, 'id' | 'submittedAt'>) => {
    const newResponse: Response = {
      ...responseData,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString()
    }
    setResponses([...responses, newResponse])
    // Update response count
    setForms(
      forms.map(form =>
        form.id === responseData.formId
          ? {
              ...form,
              responseCount: form.responseCount + 1
            }
          : form
      )
    )
  }

  const getFormById = (id: string) => forms.find(form => form.id === id)
  const getResponsesByFormId = (formId: string) =>
    responses.filter(response => response.formId === formId)

  return (
    <FormContext.Provider
      value={{
        forms,
        responses,
        addForm,
        addResponse,
        getFormById,
        getResponsesByFormId
      }}
    >
      {children}
    </FormContext.Provider>
  )
}

export function useFormContext() {
  const context = useContext(FormContext)
  if (!context) {
    throw new Error('useFormContext must be used within FormProvider')
  }
  return context
}