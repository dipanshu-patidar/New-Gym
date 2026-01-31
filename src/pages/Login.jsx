import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLES } from '../config/roles';

const Login = ({ setRole }) => {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState(ROLES.SUPER_ADMIN);

    const handleLogin = (e) => {
        e.preventDefault();
        if (setRole) {
            setRole(selectedRole);
        }
        // Simulate login - in real app this would call API
        navigate('/dashboard');
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--bg-body)',
            position: 'relative'
        }}>
            {/* Background Decor (Circles) */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                left: '-100px',
                width: '400px',
                height: '400px',
                background: 'rgba(142, 104, 229, 0.05)',
                borderRadius: '50%',
                zIndex: 0
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-50px',
                right: '-50px',
                width: '300px',
                height: '300px',
                background: 'rgba(142, 104, 229, 0.05)',
                borderRadius: '50%',
                zIndex: 0
            }}></div>

            <div style={{
                width: '100%',
                maxWidth: '450px',
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                padding: '2.5rem',
                zIndex: 1,
                margin: '1.5rem'
            }}>
                {/* Header */}
                <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                    <div style={{
                        display: 'inline-flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            background: 'var(--primary-color)',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 10px rgba(142, 104, 229, 0.4)'
                        }}>N</div>
                    </div>
                    <h1 style={{
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginBottom: '0.5rem'
                    }}>
                        Welcome to New Gym! 👋
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Please sign-in to your account and start the adventure
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                    {/* Role Selection (Simulation) */}
                    <div>
                        <label htmlFor="role">Role (Simulation)</label>
                        <select
                            id="role"
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem 1rem',
                                border: '1px solid var(--border-color)',
                                borderRadius: 'var(--radius-sm)',
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--text-primary)',
                                fontSize: '0.9375rem',
                                outline: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            {Object.values(ROLES).map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="admin@newgym.com"
                            autoFocus
                        />
                    </div>

                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                            <label htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
                            <a href="#" style={{ fontSize: '0.8125rem', color: 'var(--primary-color)' }}>Forgot Password?</a>
                        </div>
                        <input
                            type="password"
                            id="password"
                            placeholder="············"
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <input type="checkbox" id="remember" style={{ width: 'auto' }} />
                        <label htmlFor="remember" style={{ cursor: 'pointer', marginBottom: 0 }}>Remember Me</label>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{
                            width: '100%',
                            marginTop: '0.5rem',
                            padding: '0.75rem',
                            fontSize: '1rem'
                        }}
                    >
                        Sign in
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>New on our platform? </span>
                    <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 500 }}>Create an account</a>
                </div>
            </div>
        </div>
    );
};

export default Login;
