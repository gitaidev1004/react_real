import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import ThemeToggler from './components/ThemeToggler';
import UserProfile from './components/UserProfile';
import './App.css';

export default function App(){
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="app">
          <Header />
          <main>
            <ThemeToggler />
            <UserProfile />
          </main>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}
