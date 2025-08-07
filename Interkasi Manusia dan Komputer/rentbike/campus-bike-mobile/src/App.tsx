import { Component, Show, createSignal, onMount, onCleanup } from 'solid-js';
import { Router, Route, RouteSectionProps, useLocation, Navigate, useNavigate } from '@solidjs/router';
import Dashboard from './pages/Dashboard'; 
import Profile from './pages/Profile';
import Tracking from './pages/Tracking';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import BikeFinder from './pages/BikeFinder';
import QRScanner from './pages/QRScanner';
import ActiveRide from './pages/ActiveRide';
import RideSummary from './pages/RideSummary';
import RideHistory from './pages/RideHistory';
import Parking from './pages/Parking';
import Wallet from './pages/Wallet';
import History from './pages/History';
import Community from './pages/Community';
import Rewards from './pages/Rewards';
import Settings from './pages/Settings';
import HelpCenter from './pages/HelpCenter';
import BottomNavigation from './components/navigation/BottomNavigation';
import FloatingButton from './components/ui/FloatingButton';
import LogoutModal from './components/ui/LogoutModal';

// Check if current route should show navigation
const shouldShowNavigation = (pathname: string) => {
  const authRoutes = ['/login', '/register', '/forgot-password', '/test'];
  return !authRoutes.includes(pathname);
};

// Check if current route is authenticated
const isAuthenticatedRoute = (pathname: string) => {
  const authRoutes = ['/login', '/register', '/forgot-password', '/test'];
  return !authRoutes.includes(pathname);
};

const Layout: Component<RouteSectionProps> = (props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = createSignal(false);

  // Handle browser back button for logout confirmation
  onMount(() => {
    let hasNavigatedToAuth = false;
    
    onCleanup(() => {
      // Cleanup code here
    });
  });

  return (
    <div class="min-h-screen">
      <div style="padding-bottom: 50px;" class=' bg-gradient-to-br from-blue-900 via-emerald-800 to-amber-700'>
      {props.children}
      </div>
      <Show when={shouldShowNavigation(location.pathname)}>
        <BottomNavigation />
      </Show>

      {/* Global Logout Modal for back button navigation */}
      <LogoutModal 
        isOpen={showLogoutModal()} 
        onClose={() => setShowLogoutModal(false)} 
      />
    </div>
  );
};

const App: Component = () => {
  return (
    <Router root={Layout}>
      {/* Default Route - Redirect to Dashboard for authenticated users */}
      <Route path="/" component={() => <Navigate href="/login" />} />
      
      {/* Authentication Routes */}
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
       
      {/* Main App Routes */}
      <Route path="/dashboard" component={Dashboard} /> 
      <Route path="/profile" component={Profile} />
      <Route path="/tracking" component={Tracking} />
      
      {/* Bike & Ride Management */}
      <Route path="/bike-finder" component={BikeFinder} />
      <Route path="/qr-scanner" component={QRScanner} />
      <Route path="/active-ride" component={ActiveRide} />
      <Route path="/ride-summary" component={RideSummary} />
      <Route path="/ride-history" component={RideHistory} />
      <Route path="/parking" component={Parking} />
      
      {/* Financial & History */}
      <Route path="/wallet" component={Wallet} />
      <Route path="/history" component={History} />
      
      {/* Community & Rewards */}
      <Route path="/community" component={Community} />
      <Route path="/rewards" component={Rewards} />
      
      {/* Settings & Help */}
      <Route path="/settings" component={Settings} />
      <Route path="/help" component={HelpCenter} />
      <Route path="/help-center" component={HelpCenter} />
    </Router>
  );
};

export default App;
