import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  FiHome, 
  FiFileText, 
  FiSettings, 
  FiStar, 
  FiArchive
} from 'react-icons/fi';
import { useNotes } from '../context/NoteContext';

const Sidebar = () => {
  const { isDark } = useTheme();
  const { notes } = useNotes();

  const pinnedNotes = notes.filter(n => n.pinned).length;
  const archivedNotes = notes.filter(n => n.archived).length;

  return (
    <aside className={`sidebar ${isDark ? 'dark' : 'light'}`}>
      <nav className="sidebar-nav">
        <NavLink to="/" className="sidebar-link" end>
          <FiHome size={20} />
          <span>Home</span>
        </NavLink>
        
        <NavLink to="/notes" className="sidebar-link">
          <FiFileText size={20} />
          <span>All Notes</span>
          {notes.length > 0 && (
            <span className="badge">{notes.length}</span>
          )}
        </NavLink>
        
        <NavLink to="/pinned" className="sidebar-link">
          <FiStar size={20} />
          <span>Pinned</span>
          {pinnedNotes > 0 && (
            <span className="badge">{pinnedNotes}</span>
          )}
        </NavLink>
        
        <NavLink to="/archived" className="sidebar-link">
          <FiArchive size={20} />
          <span>Archived</span>
          {archivedNotes > 0 && (
            <span className="badge">{archivedNotes}</span>
          )}
        </NavLink>

        <div className="sidebar-divider"></div>
        
        <NavLink to="/settings" className="sidebar-link">
          <FiSettings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;