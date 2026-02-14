import React, { useState, useContext } from 'react'
import noteContext from '../context/notes/noteContext';
import { FaPlus, FaTag, FaHeading, FaAlignLeft } from 'react-icons/fa';

const AddNote = (props) => {
    const context = useContext(noteContext);
    const { addNote } = context;

    const [note, setNote] = useState({ title: "", description: "", tag: "" })

    const handleClick = (e) => {
        e.preventDefault();
        addNote(note.title, note.description, note.tag);
        setNote({ title: "", description: "", tag: "" });
        props.showAlert("Note Added Successfully", "success");
    }

    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value })
    }

    return (
        <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '32px',
            marginBottom: '30px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            <h2 style={{
                color: '#333',
                fontSize: '28px',
                fontWeight: '700',
                marginBottom: '32px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
            }}>
                <FaPlus style={{ color: '#667eea' }} />
                <span>Create New Note</span>
            </h2>

            <form style={{ display: 'grid', gap: '24px' }}>
                <div>
                    <div style={{
                        color: '#555',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <FaHeading style={{ fontSize: '14px' }} />
                        <span>Title</span>
                    </div>
                    <input
                        type="text"
                        name='title'
                        value={note.title}
                        onChange={onChange}
                        minLength={5}
                        required
                        placeholder="Enter note title..."
                        style={{
                            width: '100%',
                            padding: '16px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '12px',
                            fontSize: '16px',
                            transition: 'all 0.3s ease',
                            outline: 'none',
                            boxSizing: 'border-box'
                        }}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#667eea';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = '#e0e0e0';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />
                </div>

                <div>
                    <div style={{
                        color: '#555',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <FaAlignLeft style={{ fontSize: '14px' }} />
                        <span>Description</span>
                    </div>
                    <textarea
                        name='description'
                        value={note.description}
                        onChange={onChange}
                        minLength={5}
                        required
                        placeholder="Enter note description..."
                        rows="4"
                        style={{
                            width: '100%',
                            padding: '16px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '12px',
                            fontSize: '16px',
                            transition: 'all 0.3s ease',
                            outline: 'none',
                            resize: 'vertical',
                            minHeight: '120px',
                            boxSizing: 'border-box',
                            fontFamily: 'inherit'
                        }}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#667eea';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = '#e0e0e0';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />
                </div>

                <div>
                    <div style={{
                        color: '#555',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}>
                        <FaTag style={{ fontSize: '14px' }} />
                        <span>Tag</span>
                    </div>
                    <input
                        type="text"
                        name='tag'
                        value={note.tag}
                        onChange={onChange}
                        placeholder="Optional tag..."
                        style={{
                            width: '100%',
                            padding: '16px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '12px',
                            fontSize: '16px',
                            transition: 'all 0.3s ease',
                            outline: 'none',
                            boxSizing: 'border-box'
                        }}
                        onFocus={(e) => {
                            e.currentTarget.style.borderColor = '#667eea';
                            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                        }}
                        onBlur={(e) => {
                            e.currentTarget.style.borderColor = '#e0e0e0';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    />
                </div>

                <button
                    disabled={note.title.length < 5 || note.description.length < 5}
                    type="submit"
                    onClick={handleClick}
                    style={{
                        background: note.title.length >= 5 && note.description.length >= 5
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                            : '#cccccc',
                        color: 'white',
                        border: 'none',
                        padding: '18px',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: '600',
                        cursor: note.title.length >= 5 && note.description.length >= 5 ? 'pointer' : 'not-allowed',
                        transition: 'all 0.3s ease',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        marginTop: '16px'
                    }}
                    onMouseOver={(e) => {
                        if (note.title.length >= 5 && note.description.length >= 5) {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.4)';
                        }
                    }}
                    onMouseOut={(e) => {
                        if (note.title.length >= 5 && note.description.length >= 5) {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }
                    }}
                >
                    <FaPlus />
                    <span>Add Note</span>
                </button>
            </form>
        </div>
    )
}

export default AddNote;