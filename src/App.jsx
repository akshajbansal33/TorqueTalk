import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarCatalogProvider } from './context/CarCatalogContext';
import { CompareProvider } from './context/CompareContext';
import { GarageProvider } from './context/GarageContext';
import PageLoader from './components/PageLoader';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const NewCarsPage = lazy(() => import('./pages/NewCarsPage'));
const BrandsPage = lazy(() => import('./pages/BrandsPage'));
const BodyTypesPage = lazy(() => import('./pages/BodyTypesPage'));
const BudgetsPage = lazy(() => import('./pages/BudgetsPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const CarDetailPage = lazy(() => import('./pages/CarDetailPage'));
const ComparePage = lazy(() => import('./pages/ComparePage'));
const BookTestDrivePage = lazy(() => import('./pages/BookTestDrivePage'));
const GaragePage = lazy(() => import('./pages/GaragePage'));
const FinancePage = lazy(() => import('./pages/FinancePage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

/* 
  App Component
  - Multi-page SPA Routing with React Router v7 (Syllabus Module 1)
  - Route-level Code Splitting via React.lazy & Suspense
  - Global State Architecture with AuthProvider, CarCatalogProvider, CompareProvider & GarageProvider
  - ErrorBoundary & ScrollToTop for production resilience
*/
function App() {
  return (
    <Router>
      <ScrollToTop />
      <AuthProvider>
        <CarCatalogProvider>
          <CompareProvider>
            <GarageProvider>
              <ErrorBoundary>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/new-cars" element={<NewCarsPage />} />
                    <Route path="/brands" element={<BrandsPage />} />
                    <Route path="/body-types" element={<BodyTypesPage />} />
                    <Route path="/budgets" element={<BudgetsPage />} />
                    <Route path="/about-us" element={<AboutUsPage />} />
                    <Route path="/signup" element={<LoginPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/car/:id" element={<CarDetailPage />} />
                    <Route path="/compare" element={<ComparePage />} />
                    <Route path="/book-test-drive" element={<BookTestDrivePage />} />
                    <Route path="/garage" element={<GaragePage />} />
                    <Route path="/finance" element={<FinancePage />} />
                    <Route
                      path="/dashboard"
                      element={
                        <ProtectedRoute requireAdmin>
                          <DashboardPage />
                        </ProtectedRoute>
                      }
                    />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
            </GarageProvider>
          </CompareProvider>
        </CarCatalogProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
