import React, { useContext, useEffect, useRef, useState } from 'react'
import Noteitem from './Noteitem';
import AddNote from './AddNote';
import noteContext from '../context/notes/noteContext'
import { useNavigate } from 'react-router-dom'
import { FaStickyNote, FaEdit, FaChevronLeft, FaChevronRight, FaPlus } from 'react-icons/fa';

const Notes = (props) => {
    const context = useContext(noteContext);
    let navigate = useNavigate();
    const { notes, getNotes, editNote } = context;

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const notesPerPage = 5;

    useEffect(() => {
        if (localStorage.getItem('token')) {
            getNotes();
        } else {
            navigate("/login");
        }
        // eslint-disable-next-line
    }, []);

    const ref = useRef(null);
    const refClose = useRef(null);
    const [note, setNote] = useState({ id: "", etitle: "", edescription: "", etag: "" });

    // Calculate pagination
    const indexOfLastNote = currentPage * notesPerPage;
    const indexOfFirstNote = indexOfLastNote - notesPerPage;
    const currentNotes = notes.slice(indexOfFirstNote, indexOfLastNote);
    const totalPages = Math.ceil(notes.length / notesPerPage);

    const updateNote = (currentNote) => {
        ref.current.click();
        setNote({
            id: currentNote._id,
            etitle: currentNote.title,
            edescription: currentNote.description,
            etag: currentNote.tag
        });
    };

    const handleClick = (e) => {
        editNote(note.id, note.etitle, note.edescription, note.etag);
        refClose.current.click();
        props.showAlert("Note Updated Successfully", "success");
    };

    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value });
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <AddNote showAlert={props.showAlert} />

            {/* Hidden button for modal */}
            <button ref={ref} type="button"
                className="btn btn-primary d-none"
                data-bs-toggle="modal"
                data-bs-target="#exampleModal">
            </button>

            {/* Edit Note Modal */}
            <div className="modal fade" id="exampleModal" tabIndex="-1">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header" style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            padding: '20px 24px',
                            borderBottom: 'none'
                        }}>
                            <h5 className="modal-title" style={{
                                fontSize: '18px',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px'
                            }}>
                                <FaEdit />
                                <span>Edit Note</span>
                            </h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                        </div>

                        <div className="modal-body" style={{ padding: '24px' }}>
                            <div style={{ display: 'grid', gap: '16px' }}>
                                <div>
                                    <label className="form-label">Title</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name='etitle'
                                        value={note.etitle}
                                        onChange={onChange}
                                        minLength={5}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Description</label>
                                    <textarea
                                        className="form-control"
                                        name='edescription'
                                        value={note.edescription}
                                        onChange={onChange}
                                        minLength={5}
                                        required
                                        rows="4"
                                    />
                                </div>

                                <div>
                                    <label className="form-label">Tag</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name='etag'
                                        value={note.etag}
                                        onChange={onChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer" style={{
                            padding: '16px 24px',
                            borderTop: '1px solid #f0f0f0'
                        }}>
                            <button
                                ref={refClose}
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                disabled={note.etitle.length < 5 || note.edescription.length < 5}
                                onClick={handleClick}
                                type="button"
                                className="btn btn-primary"
                            >
                                Update Note
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notes Section */}
            <div style={{
                background: 'white',
                borderRadius: '20px',
                padding: '32px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                marginBottom: '30px'
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '30px',
                    flexWrap: 'wrap',
                    gap: '20px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '14px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <FaStickyNote style={{ color: 'white', fontSize: '24px' }} />
                        </div>
                        <div>
                            <h2 style={{
                                margin: '0',
                                color: '#333',
                                fontSize: '28px',
                                fontWeight: '700'
                            }}>
                                Your Notes
                            </h2>
                            <p style={{
                                margin: '4px 0 0 0',
                                color: '#666',
                                fontSize: '14px'
                            }}>
                                {notes.length} {notes.length === 1 ? 'note' : 'notes'} • Page {currentPage} of {totalPages}
                            </p>
                        </div>
                    </div>

                    {/* Pagination Controls */}
                    {notes.length > 0 && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            flexWrap: 'wrap'
                        }}>
                            <button
                                onClick={handlePrevPage}
                                disabled={currentPage === 1}
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '10px',
                                    border: '2px solid #e0e0e0',
                                    background: currentPage === 1 ? '#f5f5f5' : 'white',
                                    color: currentPage === 1 ? '#999' : '#333',
                                    fontWeight: '600',
                                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseOver={(e) => {
                                    if (currentPage !== 1) {
                                        e.currentTarget.style.borderColor = '#667eea';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (currentPage !== 1) {
                                        e.currentTarget.style.borderColor = '#e0e0e0';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }
                                }}
                            >
                                <FaChevronLeft />
                                <span>Previous</span>
                            </button>

                            <div style={{
                                padding: '8px 16px',
                                background: '#f8f9fa',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '600',
                                color: '#333'
                            }}>
                                Page {currentPage} of {totalPages}
                            </div>

                            <button
                                onClick={handleNextPage}
                                disabled={currentPage === totalPages || totalPages === 0}
                                style={{
                                    padding: '10px 20px',
                                    borderRadius: '10px',
                                    border: '2px solid #e0e0e0',
                                    background: currentPage === totalPages || totalPages === 0 ? '#f5f5f5' : 'white',
                                    color: currentPage === totalPages || totalPages === 0 ? '#999' : '#333',
                                    fontWeight: '600',
                                    cursor: currentPage === totalPages || totalPages === 0 ? 'not-allowed' : 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseOver={(e) => {
                                    if (currentPage !== totalPages && totalPages !== 0) {
                                        e.currentTarget.style.borderColor = '#667eea';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                    }
                                }}
                                onMouseOut={(e) => {
                                    if (currentPage !== totalPages && totalPages !== 0) {
                                        e.currentTarget.style.borderColor = '#e0e0e0';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }
                                }}
                            >
                                <span>Next</span>
                                <FaChevronRight />
                            </button>
                        </div>
                    )}
                </div>

                {currentNotes.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        border: '2px dashed #e0e0e0',
                        borderRadius: '16px',
                        background: '#fafafa'
                    }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #667eea20 0%, #764ba220 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 24px auto'
                        }}>
                            <FaPlus style={{ fontSize: '36px', color: '#667eea' }} />
                        </div>
                        <h3 style={{
                            color: '#333',
                            fontSize: '20px',
                            fontWeight: '600',
                            marginBottom: '12px'
                        }}>
                            No notes found
                        </h3>
                        <p style={{
                            color: '#666',
                            fontSize: '16px',
                            maxWidth: '400px',
                            margin: '0 auto 24px auto',
                            lineHeight: '1.6'
                        }}>
                            {notes.length === 0
                                ? "Start by creating your first note above. Your notes will appear here."
                                : "No notes on this page. Try a different page."
                            }
                        </p>
                        {notes.length > notesPerPage && (
                            <button
                                onClick={() => setCurrentPage(1)}
                                style={{
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    border: 'none',
                                    padding: '12px 28px',
                                    borderRadius: '10px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.3)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                Go to First Page
                            </button>
                        )}
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: '20px' }}>
                        {currentNotes.map((note) => (
                            <Noteitem
                                key={note._id}
                                note={note}
                                updateNote={updateNote}
                                showAlert={props.showAlert}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;