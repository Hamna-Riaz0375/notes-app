import React, { useState } from 'react';
import { useNotes } from '../context/NoteContext';
import { useTheme } from '../context/ThemeContext';
import { FiTrash2, FiEdit2, FiCheck, FiX, FiStar, FiArchive } from 'react-icons/fi';

const NoteCard = ({ note }) => {
  const { deleteNote, editNote, togglePin, toggleArchive } = useNotes();
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(note.text);

  const handleEdit = () => {
    if (isEditing && editText.trim()) {
      editNote(note.id, editText);
    }
    setIsEditing(!isEditing);
  };

  // Determine text color based on background brightness
  const getTextColor = (bgColor) => {
    // If background is light, use dark text
    const lightColors = ['#E8D5F5', '#D4B8E8', '#F5D5E8', '#E8B8D4', '#F0D5FF', '#E8C8FF', '#FFD5E8', '#F5C8DC'];
    if (lightColors.includes(bgColor)) {
      return isDark ? '#1A1A2E' : '#1A1A2E';
    }
    return isDark ? '#FFFFFF' : '#1A1A2E';
  };

  const textColor = getTextColor(note.color);

  return (
    <div 
      className={`note-card ${isDark ? 'dark' : 'light'}`}
      style={{ backgroundColor: note.color }}
    >
      <div className="note-card-actions-top">
        <button 
          className={`pin-btn ${note.pinned ? 'active' : ''}`}
          onClick={() => togglePin(note.id)}
          title={note.pinned ? 'Unpin note' : 'Pin note'}
        >
          <FiStar size={15} />
        </button>
        <button 
          className={`archive-btn ${note.archived ? 'active' : ''}`}
          onClick={() => toggleArchive(note.id)}
          title={note.archived ? 'Unarchive note' : 'Archive note'}
        >
          <FiArchive size={15} />
        </button>
      </div>

      {isEditing ? (
        <div className="note-edit">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows="4"
            className="edit-textarea"
            autoFocus
          />
          <div className="note-actions">
            <button onClick={handleEdit} className="save-btn">
              <FiCheck size={16} /> Save
            </button>
            <button onClick={() => setIsEditing(false)} className="cancel-btn">
              <FiX size={16} /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="note-content">
            <p style={{ color: textColor }}>{note.text}</p>
          </div>
          
          <div className="note-footer">
            <span className="note-date" style={{ color: textColor, opacity: 0.7 }}>{note.date}</span>
            <div className="note-actions-bottom">
              <button onClick={() => setIsEditing(true)} className="edit-btn" title="Edit note">
                <FiEdit2 size={15} />
              </button>
              <button onClick={() => deleteNote(note.id)} className="delete-btn" title="Delete note">
                <FiTrash2 size={15} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;