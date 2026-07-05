import React from 'react';
import { useNotes } from '../context/NoteContext';
import NoteCard from '../components/NoteCard';
import { FiStar } from 'react-icons/fi';

const Pinned = () => {
  const { notes } = useNotes();
  const pinnedNotes = notes.filter(note => note.pinned === true);

  if (pinnedNotes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrapper">
          <FiStar size={64} />
        </div>
        <h3>No pinned notes</h3>
        <p>Pin your important notes to see them here</p>
      </div>
    );
  }

  return (
    <div className="notes-page">
      <div className="page-header">
        <h2>Pinned Notes</h2>
        <span className="note-count">{pinnedNotes.length} notes</span>
      </div>
      <div className="notes-grid">
        {pinnedNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
};

export default Pinned;