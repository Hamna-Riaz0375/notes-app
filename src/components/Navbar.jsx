import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NoteContext';
import { FiSun, FiMoon, FiSearch, FiX } from 'react-icons/fi';
import { IoMdCreate } from 'react-icons/io';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { searchTerm, setSearchTerm } = useNotes();

  return (
    <header className={`navbar ${isDark ? 'dark' : 'light'}`}>
      <div className="nav-container">
        {/* ====== LEFT - LOGO ====== */}
        <div className="nav-left">
          <div className="logo-wrapper">
            <IoMdCreate className="nav-icon" />
            <h1>Notes<span>Pro</span></h1>
          </div>
        </div>
        
        {/* ====== CENTER - SEARCH ====== */}
        <div className="nav-center">
          <div className={`search-bar ${isDark ? 'dark' : 'light'}`}>
            <FiSearch className="search-icon" size={18} />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
              >
                <FiX size={18} />
              </button>
            )}
          </div>
        </div>

        {/* ====== RIGHT - THEME TOGGLE ====== */}
        <div className="nav-right">
          <button 
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;