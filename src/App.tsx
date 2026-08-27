import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';

// Public routes — eagerly loaded (fast first paint for marketing pages)
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';

// Phase 4: Lazy-load protected routes — they only load when the user is authenticated.
// This splits the bundle into separate chunks, reducing initial JS payload.
const AppPage        = lazy(() => import('./pages/AppPage'));
const Roadmap        = lazy(() => import('./pages/Roadmap'));
const CoursePage     = lazy(() => import('./pages/Course'));
const ModulePage     = lazy(() => import('./pages/Module'));
const LessonPage     = lazy(() => import('./pages/Lesson'));
const PracticePage   = lazy(() => import('./pages/Practice'));
const ProblemDetailPage = lazy(() => import('./pages/ProblemDetail'));

/** Minimal skeleton shown while lazy chunks are fetching */
const PageSpinner: React.FC = () => (
  <div
    role="status"
    aria-label="Loading page"
    className="flex min-h-screen items-center justify-center bg-slate-950"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-primary" />
      <p className="text-xs font-mono text-slate-500">Loading…</p>
    </div>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <Suspense fallback={<PageSpinner />}>
            <Routes>
              {/* Public Landing Page */}
              <Route path="/" element={<Home />} />

              {/* Authentication Routes */}
              <Route path="/login"            element={<Login />} />
              <Route path="/register"         element={<Register />} />
              <Route path="/forgot-password"  element={<ForgotPassword />} />
              <Route path="/reset-password"   element={<ResetPassword />} />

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
          </Suspense>
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
