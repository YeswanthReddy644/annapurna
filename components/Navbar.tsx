
import React from 'react';
import { User } from '../types';
import { APP_NAME } from '../constants';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onLoginClick }) => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
          A
        </div>
        <span className="font-bold text-xl tracking-tight text-gray-800 hidden sm:inline">
          {APP_NAME}
        </span>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-medium text-gray-900">{user.username}</span>
              <span className="text-xs text-gray-500 uppercase">{user.role}</span>
            </div>
            <button
              onClick={onLogout}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={onLoginClick}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-md shadow-orange-200"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
