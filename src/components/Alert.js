import React from 'react'
import { FaCheckCircle, FaExclamationCircle, FaTimes } from 'react-icons/fa'

const Alert = (props) => {
    const { alert, onClose } = props;

    if (!alert) return null;

    const alertStyles = {
        position: 'fixed',
        top: '80px',
        right: '20px',
        zIndex: 1000,
        minWidth: '300px',
        borderRadius: '12px',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        animation: 'slideInRight 0.3s ease-out',
        border: '1px solid transparent'
    };

    const typeStyles = {
        success: {
            backgroundColor: '#f0f9f0',
            color: '#2e7d32',
            borderColor: '#c5e1c5'
        },
        danger: {
            backgroundColor: '#fdf2f2',
            color: '#d32f2f',
            borderColor: '#f5c6cb'
        },
        info: {
            backgroundColor: '#e8f4fc',
            color: '#0288d1',
            borderColor: '#b3e0ff'
        }
    };

    return (
        <div style={{ ...alertStyles, ...typeStyles[alert.type] }}>
            {alert.type === 'success' ? (
                <FaCheckCircle style={{ fontSize: '20px', flexShrink: 0 }} />
            ) : (
                <FaExclamationCircle style={{ fontSize: '20px', flexShrink: 0 }} />
            )}
            <div style={{ flex: 1, fontSize: '14px', fontWeight: '500' }}>
                {alert.msg}
            </div>
            <button
                onClick={onClose}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'inherit',
                    cursor: 'pointer',
                    padding: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                <FaTimes style={{ fontSize: '16px' }} />
            </button>
        </div>
    );
}

export default Alert;