import { useNavigate } from 'react-router-dom';
import { useLocation, Link } from 'react-router-dom';
import { FaBook, FaSignOutAlt, FaUserPlus, FaSignInAlt } from 'react-icons/fa';

const Navbar = () => {
    let navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    }
    let location = useLocation();

    return (
        <nav style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '0 20px',
            boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
            position: 'sticky',
            top: 0,
            zIndex: 100
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '64px'
            }}>
                <Link
                    to="/"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        color: 'white',
                        textDecoration: 'none',
                        fontSize: '24px',
                        fontWeight: '700',
                        letterSpacing: '1px'
                    }}
                >
                    <FaBook style={{ fontSize: '28px' }} />
                    <span>iNotebook</span>
                </Link>

                <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                    <Link
                        to="/"
                        style={{
                            color: location.pathname === "/" ? '#fff' : 'rgba(255,255,255,0.9)',
                            textDecoration: 'none',
                            fontSize: '16px',
                            fontWeight: location.pathname === "/" ? '600' : '500',
                            padding: '8px 16px',
                            borderRadius: '8px',
                            transition: 'all 0.3s ease',
                            background: location.pathname === "/" ? 'rgba(255,255,255,0.2)' : 'transparent'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                        }}
                        onMouseOut={(e) => {
                            if (location.pathname !== "/") {
                                e.currentTarget.style.background = 'transparent';
                            }
                        }}
                    >
                        Home
                    </Link>

                    <Link
                        to="/about"
                        style={{
                            color: location.pathname === "/about" ? '#fff' : 'rgba(255,255,255,0.9)',
                            textDecoration: 'none',
                            fontSize: '16px',
                            fontWeight: location.pathname === "/about" ? '600' : '500',
                            padding: '8px 16px',
                            borderRadius: '8px',
                            transition: 'all 0.3s ease',
                            background: location.pathname === "/about" ? 'rgba(255,255,255,0.2)' : 'transparent'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                        }}
                        onMouseOut={(e) => {
                            if (location.pathname !== "/about") {
                                e.currentTarget.style.background = 'transparent';
                            }
                        }}
                    >
                        About
                    </Link>

                    {!localStorage.getItem('token') ? (
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <Link
                                to="/login"
                                style={{
                                    background: 'rgba(255,255,255,0.2)',
                                    color: 'white',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    padding: '8px 20px',
                                    borderRadius: '8px',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <FaSignInAlt />
                                <span>Login</span>
                            </Link>

                            <Link
                                to="/singup"
                                style={{
                                    background: 'white',
                                    color: '#667eea',
                                    padding: '8px 20px',
                                    borderRadius: '8px',
                                    textDecoration: 'none',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => {
                                    e.currentTarget.style.background = '#f8f9fa';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                }}
                                onMouseOut={(e) => {
                                    e.currentTarget.style.background = 'white';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                }}
                            >
                                <FaUserPlus />
                                <span>Sign Up</span>
                            </Link>
                        </div>
                    ) : (
                        <button
                            onClick={handleLogout}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                border: '2px solid rgba(255,255,255,0.3)',
                                padding: '8px 24px',
                                borderRadius: '8px',
                                fontSize: '14px',
                                fontWeight: '600',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all 0.3s ease',
                                cursor: 'pointer'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.3)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <FaSignOutAlt />
                            <span>Logout</span>
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;