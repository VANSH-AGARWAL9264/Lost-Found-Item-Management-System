import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Search, MapPin } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">
                <MapPin size={24} />
                Lost & Found
            </Link>
            <div className="nav-links">
                {user ? (
                    <>
                        <span style={{ color: 'var(--text-muted)' }}>Hello, {user.name}</span>
                        <Link to="/dashboard" className="btn btn-secondary" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Dashboard</Link>
                        <button onClick={handleLogout} className="btn btn-danger" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-secondary" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Login</Link>
                        <Link to="/register" className="btn" style={{ width: 'auto', padding: '0.5rem 1rem' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
