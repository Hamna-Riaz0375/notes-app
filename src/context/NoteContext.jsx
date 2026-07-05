import React, { createContext, useState, useContext, useEffect } from 'react';

const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes');
    return saved ? JSON.parse(saved) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const addNote = (text) => {
    const newNote = {
      id: Date.now(),
      text: text,
      date: new Date().toLocaleString(),
      color: getRandomPurplePink(),
      pinned: false,
      archived: false,
    };
    setNotes([newNote, ...notes]);
  };

  const deleteNote = (id) => {
    if (window.confirm('Delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const editNote = (id, newText) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, text: newText } : note
    ));
  };

  const togglePin = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, pinned: !note.pinned } : note
    ));
  };

  const toggleArchive = (id) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, archived: !note.archived } : note
    ));
  };

  const getRandomPurplePink = () => {
    const colors = [
      '#E8D5F5', '#D4B8E8', '#C9A0DC', '#B88AD4',
      '#F5D5E8', '#E8B8D4', '#DC9FC9', '#D488B8',
      '#F0D5FF', '#E8C8FF', '#D4B8F5', '#C8A8F0',
      '#FFD5E8', '#F5C8DC', '#E8B8D0', '#DCA8C4'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const filteredNotes = notes.filter(note =>
    note.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <NoteContext.Provider value={{
      notes,
      setNotes,
      searchTerm,
      setSearchTerm,
      addNote,
      deleteNote,
      editNote,
      togglePin,
      toggleArchive,
      filteredNotes,
    }}>
      {children}
    </NoteContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNotes must be used within NoteProvider');
  }
  return context;
};