import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FeedProvider } from './context/FeedContext';
import { QuoteModalProvider } from './context/QuoteModalContext';
import { AppLayout } from './components/AppLayout';
import { LandingPage } from './pages/LandingPage';
import { FeedPage } from './pages/FeedPage';
import { CreateSignalPage } from './pages/CreateSignalPage';
import { SignalDetailPage } from './pages/SignalDetailPage';
import { ExplorePage } from './pages/ExplorePage';
import { MatchPage } from './pages/MatchPage';
import { ChatListPage } from './pages/ChatListPage';
import { ChatPage } from './pages/ChatPage';
import { NotifPage } from './pages/NotifPage';
import { NotifProvider } from './context/NotifContext';
import { UnlockProvider } from './context/UnlockContext';
import { FollowProvider } from './context/FollowContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { ThemeProvider } from './context/ThemeContext';
import { ChallengeModalProvider } from './context/ChallengeModalContext';
import { ProfilePage } from './pages/ProfilePage';
import { ProfileViewPage } from './pages/ProfileViewPage';
import { PsychologicalTestsPage } from './pages/PsychologicalTestsPage';
import { SettingsPage } from './pages/SettingsPage';
import './index.css';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/landing" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/landing" element={<LandingPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/feed" replace />} />
        <Route path="feed" element={<FeedPage />} />
        <Route path="create" element={<CreateSignalPage />} />
        <Route path="signal/:id" element={<SignalDetailPage />} />
        <Route path="explore" element={<ExplorePage />} />
        <Route path="search" element={<Navigate to="/explore" replace />} />
        <Route path="chat" element={<ChatListPage />} />
        <Route path="match" element={<MatchPage />} />
        <Route path="notif" element={<NotifPage />} />
        <Route path="match/:userId" element={<ChatPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="profile/tests" element={<PsychologicalTestsPage />} />
        <Route path="profile/:userId" element={<ProfileViewPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/landing" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <FeedProvider>
        <NotifProvider>
          <UnlockProvider>
          <FollowProvider>
          <BookmarkProvider>
          <ThemeProvider>
          <QuoteModalProvider>
            <ChallengeModalProvider>
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </ChallengeModalProvider>
          </QuoteModalProvider>
          </ThemeProvider>
          </BookmarkProvider>
          </FollowProvider>
          </UnlockProvider>
        </NotifProvider>
      </FeedProvider>
    </AuthProvider>
  );
}
