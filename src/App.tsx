import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import AppPage from './pages/AppPage';
import Roadmap from './pages/Roadmap';
import CoursePage from './pages/Course';
import ModulePage from './pages/Module';
import LessonPage from './pages/Lesson';
import PracticePage from './pages/Practice';
import ProblemDetailPage from './pages/ProblemDetail';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <Routes>
            {/* Public Landing Page */}
            <Route path="/" element={<Home />} />

            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected Dashboard Destination */}
            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <AppPage />
                </ProtectedRoute>
              }
            />

            {/* Protected Interactive Roadmap */}
            <Route
              path="/roadmap"
              element={
                <ProtectedRoute>
                  <Roadmap />
                </ProtectedRoute>
              }
            />

            {/* Protected Coding Practice Routes */}
            <Route
              path="/practice"
              element={
                <ProtectedRoute>
                  <PracticePage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/practice/problems/:problemId"
              element={
                <ProtectedRoute>
                  <ProblemDetailPage />
                </ProtectedRoute>
              }
            />

            {/* Protected Course Overview Route */}
            <Route
              path="/courses/:courseId"
              element={
                <ProtectedRoute>
                  <CoursePage />
                </ProtectedRoute>
              }
            />

            {/* Protected Module Route */}
            <Route
              path="/courses/:courseId/modules/:moduleId"
              element={
                <ProtectedRoute>
                  <ModulePage />
                </ProtectedRoute>
              }
            />

            {/* Protected Lesson Route */}
            <Route
              path="/courses/:courseId/modules/:moduleId/lessons/:lessonId"
              element={
                <ProtectedRoute>
                  <LessonPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
