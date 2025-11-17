import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FormProvider } from './context/FormContext';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/admin/Dashboard';
import { FormBuilder } from './pages/admin/FormBuilder';
import { FormResponses } from './pages/admin/FormResponses';
import { FormViewer } from './pages/FormViewer';
export function App() {
  return <FormProvider>
      <BrowserRouter>
        <div className="min-h-screen w-full">
          <Navbar />
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/create" element={<FormBuilder />} />
            <Route path="/admin/forms/:id" element={<FormResponses />} />
            <Route path="/form/:id" element={<FormViewer />} />
          </Routes>
        </div>
      </BrowserRouter>
    </FormProvider>;
}