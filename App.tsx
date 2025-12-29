
import React, { useState, useEffect } from 'react';
import { Role, User } from './types';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'LANDING' | 'LOGIN' | 'DASHBOARD'>('LANDING');

  const handleLogin = (role: Role) => {
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      username: role === 'ADMIN' ? 'Admin' : 'Customer',
      role
    };
    setUser(mockUser);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setView('LANDING');
  };

  const renderContent = () => {
    switch (view) {
      case 'LANDING':
        return <LandingPage onGetStarted={() => setView('LOGIN')} />;
      case 'LOGIN':
        return <LoginPage onLogin={handleLogin} onBack={() => setView('LANDING')} />;
      case 'DASHBOARD':
        if (user?.role === 'ADMIN') {
          return <AdminDashboard />;
        }
        return <UserDashboard user={user!} />;
      default:
        return <LandingPage onGetStarted={() => setView('LOGIN')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onLoginClick={() => setView('LOGIN')} 
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-container mx-auto text-center">
          <p className="text-gray-400">© 2024 Annapurna Homely Food. Crafted with love for authentic taste.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
