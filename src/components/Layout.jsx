import React from 'react';
import { useTheme } from '../context/ThemeContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const { isDark } = useTheme();

  return (
    <div className={`app ${isDark ? 'dark-theme' : 'light-theme'}`}>
      <Navbar />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;