import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { NoteProvider } from './context/NoteContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Notes from './pages/Notes';
import Pinned from './pages/Pinned';
import Archived from './pages/Archived';
import Settings from './pages/Settings';
import './styles/App.css';
import './styles/themes.css';
import './styles/home.css';
import './styles/notes.css';
import './styles/settings.css';

function App() {
  return (
    <ThemeProvider>
      <NoteProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/notes" element={<Notes />} />
              <Route path="/pinned" element={<Pinned />} />
              <Route path="/archived" element={<Archived />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        </Router>
      </NoteProvider>
    </ThemeProvider>
  );
}

export default App;