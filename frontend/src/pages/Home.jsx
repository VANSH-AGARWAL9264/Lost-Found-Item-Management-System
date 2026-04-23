import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
    const { user } = useContext(AuthContext);

    if (user) {
        return <Navigate to="/dashboard" />;
    }

    return (
        <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to right, #818cf8, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Campus Lost & Found
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                A centralized platform for students to report lost items and post found belongings. Reconnect with your lost items today.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <a href="/login" className="btn" style={{ width: 'auto', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>Login</a>
                <a href="/register" className="btn btn-secondary" style={{ width: 'auto', padding: '1rem 2.5rem', fontSize: '1.1rem' }}>Register</a>
            </div>
        </div>
    );
};

export default Home;
