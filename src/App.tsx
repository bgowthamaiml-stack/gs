import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopBar } from './components/TopBar';
import { OtpLoginScreen } from './components/OtpLoginModal';
import { CustomerDashboard } from './dashboards/CustomerDashboard';
import { ProfessionalDashboard } from './dashboards/ProfessionalDashboard';
import { CoordinatorDashboard } from './dashboards/CoordinatorDashboard';
import { ShopDashboard } from './dashboards/ShopDashboard';
import { AdminDashboard } from './dashboards/AdminDashboard';

const MainShell: React.FC = () => {
  const { isAuthenticated, role, theme } = useApp();

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        theme === 'dark'
          ? 'dark bg-stone-950 text-stone-100'
          : 'bg-stone-50 text-stone-900'
      }`}
    >
      <TopBar />
      <main>
        {!isAuthenticated ? (
          <OtpLoginScreen />
        ) : role === 'customer' ? (
          <CustomerDashboard />
        ) : role === 'professional' ? (
          <ProfessionalDashboard />
        ) : role === 'coordinator' ? (
          <CoordinatorDashboard />
        ) : role === 'shop' ? (
          <ShopDashboard />
        ) : (
          <AdminDashboard />
        )}
      </main>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

export default App;
