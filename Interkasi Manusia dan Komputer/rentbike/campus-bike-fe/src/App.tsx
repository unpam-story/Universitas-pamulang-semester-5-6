import { Router, Route } from '@solidjs/router';
import { lazy } from 'solid-js';
import MainLayout from './layouts/MainLayout';
import Analytics from './pages/Analytics';
import StationManagement from './pages/StationManagement';
// Lazy load components
const Auth = lazy(() => import('./pages/Auth'));
const LoginForm = lazy(() => import('./components/auth/LoginForm'));
const RegisterForm = lazy(() => import('./components/auth/RegisterForm'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));
const RealtimeMonitoring = lazy(() => import('./pages/RealtimeMonitoring'));
const UserManagement = lazy(() => import('./pages/UserManagement'));
const Financial = lazy(() => import('./pages/Financial'));
const Emergency = lazy(() => import('./pages/Emergency'));

// Simple placeholder component for other pages
const PlaceholderPage = (props: { title: string }) => (
  <div class="flex items-center justify-center h-96">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">{props.title}</h1>
      <p class="text-gray-600">This page is under development</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      {/* Auth Routes */}
      <Route path="/auth" component={Auth} />
      <Route path="/login" component={LoginForm} />
      <Route path="/register" component={RegisterForm} />
   
      
      {/* Protected Routes */}
      <Route path="/" component={() => (
        <MainLayout>
          <Dashboard />
        </MainLayout>
      )} />
      
      <Route path="/dashboard" component={() => (
        <MainLayout>
          <Dashboard />
        </MainLayout>
      )} />
      
      <Route path="/monitoring" component={() => (
        <MainLayout>
          <RealtimeMonitoring />
        </MainLayout>
      )} />

      <Route path="/profile" component={() => (
        <MainLayout>
          <Profile />
        </MainLayout>
      )} />

      <Route path="/settings" component={() => (
        <MainLayout>
          <Settings />
        </MainLayout>
      )} />
      
    
      {/* Unpam Bike Admin Routes */}
      <Route path="/user-management" component={() => (
        <MainLayout>
          <UserManagement />
        </MainLayout>
      )} />
      
      <Route path="/financial" component={() => (
        <MainLayout>
          <Financial />
        </MainLayout>
      )} />
      
      <Route path="/emergency" component={() => (
        <MainLayout>
          <Emergency />
        </MainLayout>
      )} />
      
      <Route path="/analytics" component={() => (
        <MainLayout>
          <Analytics />
        </MainLayout>
      )} />
      
      <Route path="/station-management" component={() => (
        <MainLayout>
          <StationManagement />
        </MainLayout>
      )} />
    </Router>
  );
}

export default App; 