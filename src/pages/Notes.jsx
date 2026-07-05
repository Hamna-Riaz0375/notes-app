import React from 'react';
import { useNotes } from '../context/NoteContext';
import NoteCard from '../components/NoteCard';
import { FiInbox } from 'react-icons/fi';

const Notes = () => {
  const { filteredNotes } = useNotes();

  if (filteredNotes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon-wrapper">
          <FiInbox size={64} />
        </div>
        <h3>No notes found</h3>
        <p>Create your first note from the home page</p>
      </div>
    );
  }

  return (
    <div className="notes-page">
      <div className="page-header">
        <h2>All Notes</h2>
        <span className="note-count">{filteredNotes.length} notes</span>
      </div>
      <div className="notes-grid">
        {filteredNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
};

export default Notes;