import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState({ id: null, title: '', content: '' });
  const [isEditing, setIsEditing] = useState(false);
  const titleInputRef = useRef(null);

  // Load notes from localStorage on component mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // Focus on title input when editing
  useEffect(() => {
    if (isEditing && titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [isEditing]);

  const addNote = () => {
    if (currentNote.title.trim() === '' || currentNote.content.trim() === '') {
      alert('Please fill in both title and content');
      return;
    }

    const newNote = {
      id: Date.now(),
      title: currentNote.title,
      content: currentNote.content,
      createdAt: new Date().toLocaleDateString(),
      updatedAt: new Date().toLocaleDateString()
    };

    setNotes([newNote, ...notes]);
    setCurrentNote({ id: null, title: '', content: '' });
    setIsEditing(false);
  };

  const editNote = (note) => {
    setCurrentNote(note);
    setIsEditing(true);
  };

  const updateNote = () => {
    if (currentNote.title.trim() === '' || currentNote.content.trim() === '') {
      alert('Please fill in both title and content');
      return;
    }

    const updatedNotes = notes.map(note =>
      note.id === currentNote.id
        ? { ...currentNote, updatedAt: new Date().toLocaleDateString() }
        : note
    );

    setNotes(updatedNotes);
    setCurrentNote({ id: null, title: '', content: '' });
    setIsEditing(false);
  };

  const deleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const cancelEdit = () => {
    setCurrentNote({ id: null, title: '', content: '' });
    setIsEditing(false);
  };

  const startNewNote = () => {
    setCurrentNote({ id: null, title: '', content: '' });
    setIsEditing(true);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📝 My Notes App</h1>
        <p>Keep track of your thoughts and ideas</p>
      </header>

      <main className="main-content">
        {/* Note Form */}
        <div className="note-form-container">
          <div className="note-form">
            <h2>{isEditing ? (currentNote.id ? 'Edit Note' : 'Add New Note') : 'Create a Note'}</h2>
            
            {isEditing ? (
              <>
                <input
                  ref={titleInputRef}
                  type="text"
                  placeholder="Note title..."
                  value={currentNote.title}
                  onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                  className="title-input"
                />
                <textarea
                  placeholder="Write your note here..."
                  value={currentNote.content}
                  onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                  className="content-textarea"
                  rows="6"
                />
                <div className="form-buttons">
                  <button 
                    onClick={currentNote.id ? updateNote : addNote}
                    className="save-btn"
                  >
                    {currentNote.id ? 'Update Note' : 'Save Note'}
                  </button>
                  <button onClick={cancelEdit} className="cancel-btn">
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <button onClick={startNewNote} className="new-note-btn">
                ➕ Create New Note
              </button>
            )}
          </div>
        </div>

        {/* Notes List */}
        <div className="notes-container">
          <div className="notes-header">
            <h2>Your Notes ({notes.length})</h2>
          </div>
          
          {notes.length === 0 ? (
            <div className="empty-state">
              <p>📄 No notes yet. Create your first note!</p>
            </div>
          ) : (
            <div className="notes-grid">
              {notes.map(note => (
                <div key={note.id} className="note-card">
                  <div className="note-header">
                    <h3 className="note-title">{note.title}</h3>
                    <div className="note-actions">
                      <button 
                        onClick={() => editNote(note)}
                        className="edit-btn"
                        title="Edit note"
                      >
                        ✏️
                      </button>
                      <button 
                        onClick={() => deleteNote(note.id)}
                        className="delete-btn"
                        title="Delete note"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                  <div className="note-content">
                    {note.content}
                  </div>
                  <div className="note-footer">
                    <small>Created: {note.createdAt}</small>
                    {note.updatedAt !== note.createdAt && (
                      <small>Updated: {note.updatedAt}</small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;