import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, Spinner, useAuth } from '@ep/ui';
import { NavBar } from './components/NavBar.jsx';
import { Footer } from './components/Footer.jsx';
import { ForgotPasswordPage, LoginPage, RegisterPage, ResetPasswordPage, VerifyEmailPage } from './pages/AuthPages.jsx';
import { CambridgePage } from './pages/CambridgePage.jsx';
import { DashboardPage } from './pages/Dashboard.jsx';
import { LessonDetailPage } from './pages/LessonDetail.jsx';
import { LessonsPage } from './pages/Lessons.jsx';
import { ListeningPage } from './pages/ListeningPage.jsx';
import { SpeakingPage } from './pages/SpeakingPage.jsx';
import { CultureVideosPage } from './pages/CultureVideosPage.jsx';
import { ExamsPage } from './pages/ExamsPage.jsx';
import { AdminPortalPage } from './pages/AdminPortalPage.jsx';
import { MockPaymentPage, PaymentResultPage, VietQrPaymentPage } from './pages/PaymentPages.jsx';
import { PlacementTestPage } from './pages/PlacementTest.jsx';
import { PricingPage } from './pages/Pricing.jsx';
import { ProfilePage } from './pages/Profile.jsx';
import { QuizPage } from './pages/QuizPage.jsx';
import { ReviewPage } from './pages/Review.jsx';
import { TopicDetailPage } from './pages/TopicDetail.jsx';
import { TopicsPage } from './pages/Topics.jsx';
import { UnitWorkspacePage } from './pages/UnitWorkspacePage.jsx';
import { UnitsPage } from './pages/UnitsPage.jsx';

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <Spinner />;
  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { loading } = useAuth();
  if (loading) return <Spinner />;
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/units" element={<UnitsPage />} />
        <Route path="/units/:unit" element={<UnitWorkspacePage />} />
        <Route path="/cambridge" element={<CambridgePage />} />
        <Route path="/placement-test" element={<PlacementTestPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/topics" element={<TopicsPage />} />
        <Route path="/topics/:slug" element={<TopicDetailPage />} />
        <Route path="/grammar" element={<LessonsPage />} />
        <Route path="/grammar/:slug" element={<LessonDetailPage />} />
        <Route path="/listening" element={<ListeningPage />} />
        <Route path="/speaking" element={<SpeakingPage />} />
        <Route path="/videos" element={<CultureVideosPage />} />
        <Route path="/exams" element={<ExamsPage />} />
        <Route path="/quiz/:source" element={<QuizPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/review" element={<Protected><ReviewPage /></Protected>} />
        <Route path="/profile" element={<Protected><ProfilePage /></Protected>} />
        <Route path="/payment/mock" element={<Protected><MockPaymentPage /></Protected>} />
        <Route path="/payment/vietqr" element={<Protected><VietQrPaymentPage /></Protected>} />
        <Route path="/payment/result" element={<Protected><PaymentResultPage /></Protected>} />
        <Route path="/admin/*" element={<Protected><AdminPortalPage /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
