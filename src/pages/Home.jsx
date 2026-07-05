import React, { useState } from 'react';
import { useNotes } from '../context/NoteContext';
import { useTheme } from '../context/ThemeContext';
import { FiMic, FiMicOff, FiPlus } from 'react-icons/fi';
import NoteCard from '../components/NoteCard';

const Home = () => {
  const { addNote, filteredNotes } = useNotes();
  const { isDark } = useTheme();
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);

  const startVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Voice recognition not supported in this browser.');
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(result => result[0].transcript)
        .join('');
      setText(transcript);
    };

    recognition.start();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addNote(text);
      setText('');
    }
  };

  const recentNotes = filteredNotes.slice(0, 6);

  return (
    <div className="home-page">
      <div className={`add-note-container ${isDark ? 'dark' : 'light'}`}>
        <div className="add-note-header">
          <h3>Create Note</h3>
          <p>Capture your thoughts instantly</p>
        </div>
        
        <form onSubmit={handleSubmit} className="add-note-form">
          <textarea
            placeholder="Write something..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="3"
            className={`note-input ${isDark ? 'dark' : 'light'}`}
          />
          <div className="input-actions">
            <button
              type="button"
              onClick={startVoiceRecognition}
              className={`voice-btn ${isListening ? 'listening' : ''}`}
            >
              {isListening ? <FiMicOff size={16} /> : <FiMic size={16} />}
              <span>{isListening ? 'Recording...' : 'Voice'}</span>
            </button>
            <button type="submit" className="submit-btn">
              <FiPlus size={16} />
              <span>Add Note</span>
            </button>
          </div>
        </form>
      </div>

      {recentNotes.length > 0 && (
        <div className="recent-notes">
          <h3>Recent Notes</h3>
          <div className="notes-grid">
            {recentNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;