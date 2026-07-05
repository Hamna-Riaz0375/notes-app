import React from 'react';
import { useNotes } from '../context/NoteContext';
import NoteCard from '../components/NoteCard';
import { FiArchive } from 'react-icons/fi';

const Archived = () => {
  const { notes } = useNotes();
  const archivedNotes = notes.filter(note => note.archived === true);

  if (archivedNotes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrapper">
          <FiArchive size={64} />
        </div>
        <h3>No archived notes</h3>
        <p>Archive notes you want to keep but don't need right now</p>
      </div>
    );
  }

  return (
    <div className="notes-page">
      <div className="page-header">
        <h2>Archived Notes</h2>
        <span className="note-count">{archivedNotes.length} notes</span>
      </div>
      <div className="notes-grid">
        {archivedNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
};

export default Archived;