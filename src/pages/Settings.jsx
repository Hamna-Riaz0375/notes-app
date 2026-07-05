import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NoteContext';
import { 
  FiBell, 
  FiMoon, 
  FiSun, 
  FiDownload, 
  FiUpload,
  FiTrash2,
  FiSave,
  FiUser,
  FiMail,
  FiLock,
  FiGlobe
} from 'react-icons/fi';

const Settings = () => {
  const { isDark, toggleTheme } = useTheme();
  const { notes, setNotes } = useNotes();
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [language, setLanguage] = useState('english');

  const exportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'notes_backup.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importNotes = () => {
    document.getElementById('fileInput').click();
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedNotes = JSON.parse(e.target.result);
        setNotes([...importedNotes, ...notes]);
        alert('Notes imported successfully!');
      } catch (error) {
        alert('Error importing notes. Please check file format.');
      }
    };
    reader.readAsText(file);
  };

  const clearAllNotes = () => {
    if (window.confirm('Are you sure you want to delete all notes? This cannot be undone!')) {
      setNotes([]);
      alert('All notes cleared!');
    }
  };

  return (
    <div className="settings-page">
      <div className="page-header">
        <h2>Settings</h2>
        <p>Manage your app preferences</p>
      </div>

      <input 
        type="file" 
        id="fileInput" 
        style={{ display: 'none' }} 
        accept=".json"
        onChange={handleFileUpload}
      />

      <div className="settings-grid">
        {/* Theme Settings */}
        <div className="settings-card">
          <div className="settings-card-header">
            <h3>Theme</h3>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              {isDark ? <FiMoon size={20} /> : <FiSun size={20} />}
              <span>Dark Mode</span>
            </div>
            <button 
              className={`toggle-btn ${isDark ? 'active' : ''}`}
              onClick={toggleTheme}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-card">
          <div className="settings-card-header">
            <h3>Notifications</h3>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiBell size={20} />
              <span>Push Notifications</span>
            </div>
            <button 
              className={`toggle-btn ${notifications ? 'active' : ''}`}
              onClick={() => setNotifications(!notifications)}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiSave size={20} />
              <span>Auto Save</span>
            </div>
            <button 
              className={`toggle-btn ${autoSave ? 'active' : ''}`}
              onClick={() => setAutoSave(!autoSave)}
            >
              <div className="toggle-slider"></div>
            </button>
          </div>
        </div>

        {/* Language */}
        <div className="settings-card">
          <div className="settings-card-header">
            <h3>Language</h3>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiGlobe size={20} />
              <span>App Language</span>
            </div>
            <select 
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="english">English</option>
              <option value="urdu">Urdu</option>
              <option value="hindi">Hindi</option>
              <option value="arabic">Arabic</option>
            </select>
          </div>
        </div>

        {/* Account */}
        <div className="settings-card">
          <div className="settings-card-header">
            <h3>Account</h3>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiUser size={20} />
              <span>Name</span>
            </div>
            <input 
              type="text" 
              className="settings-input"
              placeholder="Your Name"
              defaultValue="User"
            />
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiMail size={20} />
              <span>Email</span>
            </div>
            <input 
              type="email" 
              className="settings-input"
              placeholder="user@email.com"
              defaultValue="user@notesapp.com"
            />
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-card">
          <div className="settings-card-header">
            <h3>Data Management</h3>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiDownload size={20} />
              <span>Export Notes</span>
            </div>
            <button className="settings-btn primary" onClick={exportNotes}>
              Export
            </button>
          </div>
          <div className="settings-item">
            <div className="settings-item-left">
              <FiUpload size={20} />
              <span>Import Notes</span>
            </div>
            <button className="settings-btn secondary" onClick={importNotes}>
              Import
            </button>
          </div>
          <div className="settings-item danger">
            <div className="settings-item-left">
              <FiTrash2 size={20} />
              <span>Clear All Notes</span>
            </div>
            <button className="settings-btn danger" onClick={clearAllNotes}>
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;