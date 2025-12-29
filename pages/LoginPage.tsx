
import React, { useState } from 'react';
import { Role } from '../types';

interface LoginPageProps {
  onLogin: (role: Role) => void;
  onBack: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBack }) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Please select a login type');
      return;
    }

    // Simple simulation
    if (selectedRole === 'ADMIN') {
      if (password === 'admin123') {
        onLogin('ADMIN');
      } else {
        setError('Invalid admin password (try: admin123)');
      }
    } else {
      onLogin('USER');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 px-6">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
        <button 
          onClick={onBack}
          className="text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-2 text-sm"
        >
          ← Back to Home
        </button>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-gray-500 mb-8">Please select your account type to continue.</p>

        <form onSubmit={handleAuth} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => { setSelectedRole('USER'); setError(''); }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                selectedRole === 'USER' 
                  ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' 
                  : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <span className="text-3xl">🍔</span>
              <span className="font-semibold text-gray-700">User</span>
            </button>
            <button
              type="button"
              onClick={() => { setSelectedRole('ADMIN'); setError(''); }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${
                selectedRole === 'ADMIN' 
                  ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' 
                  : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              <span className="text-3xl">🔑</span>
              <span className="font-semibold text-gray-700">Admin</span>
            </button>
          </div>

          {selectedRole === 'ADMIN' && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          )}

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-200"
          >
            Continue to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
