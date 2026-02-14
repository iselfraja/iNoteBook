import React from 'react'
import { FaLock, FaCloud, FaMobileAlt, FaRocket } from 'react-icons/fa'

const About = () => {
    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            padding: '60px 0'
        }}>
            <div className="container">
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto'
                }}>
                    {/* Hero Section */}
                    <div style={{
                        textAlign: 'center',
                        marginBottom: '60px'
                    }}>
                        <h1 style={{
                            fontSize: '48px',
                            fontWeight: '700',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: '20px'
                        }}>
                            About iNotebook
                        </h1>
                        <p style={{
                            fontSize: '20px',
                            color: '#555',
                            maxWidth: '800px',
                            margin: '0 auto',
                            lineHeight: '1.6'
                        }}>
                            Your personal digital notebook for storing, organizing, and accessing your notes from anywhere.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '30px',
                        marginBottom: '60px'
                    }}>
                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            textAlign: 'center',
                            transition: 'all 0.3s ease'
                        }} className="note-card">
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '15px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto'
                            }}>
                                <FaLock style={{ color: 'white', fontSize: '24px' }} />
                            </div>
                            <h3 style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                marginBottom: '15px',
                                color: '#333'
                            }}>
                                Secure & Private
                            </h3>
                            <p style={{
                                color: '#666',
                                lineHeight: '1.6'
                            }}>
                                Your notes are encrypted and stored securely. Only you can access your private notebook.
                            </p>
                        </div>

                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            textAlign: 'center',
                            transition: 'all 0.3s ease'
                        }} className="note-card">
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '15px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto'
                            }}>
                                <FaCloud style={{ color: 'white', fontSize: '24px' }} />
                            </div>
                            <h3 style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                marginBottom: '15px',
                                color: '#333'
                            }}>
                                Cloud Sync
                            </h3>
                            <p style={{
                                color: '#666',
                                lineHeight: '1.6'
                            }}>
                                Access your notes from any device. Your data syncs automatically across all your devices.
                            </p>
                        </div>

                        <div style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '30px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                            textAlign: 'center',
                            transition: 'all 0.3s ease'
                        }} className="note-card">
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '15px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 20px auto'
                            }}>
                                <FaMobileAlt style={{ color: 'white', fontSize: '24px' }} />
                            </div>
                            <h3 style={{
                                fontSize: '20px',
                                fontWeight: '600',
                                marginBottom: '15px',
                                color: '#333'
                            }}>
                                Mobile Friendly
                            </h3>
                            <p style={{
                                color: '#666',
                                lineHeight: '1.6'
                            }}>
                                Perfectly responsive design that works flawlessly on desktop, tablet, and mobile devices.
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '20px',
                        padding: '50px',
                        color: 'white',
                        textAlign: 'center',
                        marginBottom: '60px'
                    }}>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                            gap: '30px'
                        }}>
                            <div>
                                <div style={{
                                    fontSize: '48px',
                                    fontWeight: '700',
                                    marginBottom: '10px'
                                }}>
                                    10K+
                                </div>
                                <div style={{
                                    fontSize: '18px',
                                    opacity: '0.9'
                                }}>
                                    Active Users
                                </div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '48px',
                                    fontWeight: '700',
                                    marginBottom: '10px'
                                }}>
                                    500K+
                                </div>
                                <div style={{
                                    fontSize: '18px',
                                    opacity: '0.9'
                                }}>
                                    Notes Created
                                </div>
                            </div>
                            <div>
                                <div style={{
                                    fontSize: '48px',
                                    fontWeight: '700',
                                    marginBottom: '10px'
                                }}>
                                    99.9%
                                </div>
                                <div style={{
                                    fontSize: '18px',
                                    opacity: '0.9'
                                }}>
                                    Uptime
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div style={{
                        textAlign: 'center',
                        background: 'white',
                        borderRadius: '20px',
                        padding: '50px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
                    }}>
                        <FaRocket style={{
                            fontSize: '60px',
                            marginBottom: '20px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }} />
                        <h2 style={{
                            fontSize: '32px',
                            fontWeight: '700',
                            marginBottom: '20px',
                            color: '#333'
                        }}>
                            Ready to organize your thoughts?
                        </h2>
                        <p style={{
                            fontSize: '18px',
                            color: '#666',
                            maxWidth: '600px',
                            margin: '0 auto 30px auto',
                            lineHeight: '1.6'
                        }}>
                            Join thousands of users who are already using iNotebook to stay organized and productive.
                        </p>
                        <a
                            href="/singup"
                            style={{
                                display: 'inline-block',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                padding: '16px 40px',
                                borderRadius: '12px',
                                textDecoration: 'none',
                                fontSize: '16px',
                                fontWeight: '600',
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
                            Get Started Free
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;