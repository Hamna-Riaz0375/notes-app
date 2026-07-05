import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiHeart } from 'react-icons/fi';

const Footer = () => {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={`footer ${isDark ? 'dark' : 'light'}`}>
      <div className="footer-content">
        <p>Made with <FiHeart className="heart-icon" /> by You</p>
        <p className="footer-year">© {year} NotesPro</p>
      </div>
    </footer>
  );
};

export default Footer;