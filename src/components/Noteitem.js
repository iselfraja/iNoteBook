import React, { useContext } from 'react';
import { FaTrash, FaEdit, FaTag, FaStickyNote, FaClock } from 'react-icons/fa';
import noteContext from '../context/notes/noteContext';

const Noteitem = (props) => {
    const context = useContext(noteContext);
    const { deleteNote } = context;
    const { note, updateNote, showAlert } = props;

    const handleDelete = () => {
        deleteNote(note._id);
        showAlert("Note Deleted Successfully", "danger");
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Generate consistent color based on note title
    const stringToColor = (str) => {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }

        const colors = [
            '#667eea', '#764ba2', '#f093fb', '#f5576c',
            '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
            '#fa709a', '#fee140', '#a8edea', '#fed6e3'
        ];

        return colors[Math.abs(hash) % colors.length];
    };

    const noteColor = stringToColor(note.title);

    return (
        <div style={{
            marginBottom: '20px',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            <div className="note-card" style={{
                background: 'white',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
                borderLeft: `4px solid ${noteColor}`,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                position: 'relative'
            }}>
                {/* Note header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: '16px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: `linear-gradient(135deg, ${noteColor} 0%, ${noteColor}80 100%)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                        }}>
                            <FaStickyNote style={{ color: 'white', fontSize: '18px' }} />
                        </div>
                        <div>
                            <h5 style={{
                                margin: '0',
                                color: '#333',
                                fontSize: '18px',
                                fontWeight: '600',
                                lineHeight: '1.4'
                            }}>
                                {note.title}
                            </h5>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                marginTop: '4px'
                            }}>
                                <FaClock style={{ fontSize: '12px', color: '#999' }} />
                                <span style={{
                                    fontSize: '12px',
                                    color: '#999',
                                    fontWeight: '500'
                                }}>
                                    {formatDate(note.date || new Date())}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            onClick={() => updateNote(note)}
                            style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                background: '#f8f9fa',
                                border: '1px solid #e0e0e0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                color: '#667eea'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = '#667eea';
                                e.currentTarget.style.color = 'white';
                                e.currentTarget.style.transform = 'scale(1.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = '#f8f9fa';
                                e.currentTarget.style.color = '#667eea';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                        >
                            <FaEdit />
                        </button>
                        <button
                            onClick={handleDelete}
                            style={{
                                width: '36px',
                                height: '36px',
                                borderRadius: '8px',
                                background: '#f8f9fa',
                                border: '1px solid #e0e0e0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                color: '#f5576c'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = '#f5576c';
                                e.currentTarget.style.color = 'white';
                                e.currentTarget.style.transform = 'scale(1.1)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = '#f8f9fa';
                                e.currentTarget.style.color = '#f5576c';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                        >
                            <FaTrash />
                        </button>
                    </div>
                </div>

                {/* Note content */}
                <p style={{
                    color: '#555',
                    fontSize: '14px',
                    lineHeight: '1.6',
                    margin: '0 0 16px 0',
                    flex: 1
                }}>
                    {note.description}
                </p>

                {/* Note footer */}
                {note.tag && (
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        paddingTop: '16px',
                        borderTop: '1px solid #f0f0f0'
                    }}>
                        <FaTag style={{ fontSize: '14px', color: noteColor }} />
                        <span style={{
                            fontSize: '12px',
                            color: noteColor,
                            fontWeight: '600',
                            padding: '4px 12px',
                            background: `${noteColor}15`,
                            borderRadius: '20px'
                        }}>
                            {note.tag}
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Noteitem;