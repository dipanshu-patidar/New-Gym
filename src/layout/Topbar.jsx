import React, { useState } from 'react';
import { Menu, Search, Bell, User, LogOut, UserCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Topbar = ({ toggleSidebar, collapsed }) => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        // Navigate to login
        navigate('/login');
        setDropdownOpen(false);
    };

    const handleProfile = () => {
        navigate('/profile/me');
        setDropdownOpen(false);
    }

    return (
        <header style={{
            height: 'var(--topbar-height)',
            position: 'fixed',
            top: 0,
            right: 0,
            left: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
            backgroundColor: 'var(--bg-body)',
            padding: '0.75rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'left var(--transition-normal)',
            zIndex: 900
        }}>
            {/* Floating Card Design */}
            <div style={{
                width: '100%',
                height: '100%',
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 1rem'
            }}>

                {/* Left Side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                        onClick={toggleSidebar}
                        className="btn"
                        style={{ padding: '0.5rem', background: 'transparent', color: 'var(--text-primary)' }}
                    >
                        <Menu size={20} />
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                        <Search size={18} />
                        <span style={{ fontSize: '0.9rem', display: 'none' }}>Search (Ctrl+/)</span>
                    </div>
                </div>

                {/* Right Side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button className="btn" style={{ padding: '0.5rem', background: 'transparent', color: 'var(--text-primary)' }}>
                        <Bell size={20} />
                    </button>

                    <div style={{ position: 'relative' }}>
                        <div
                            style={{ position: 'relative', cursor: 'pointer' }}
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                            <div style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                background: '#e0defe',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary-color)'
                            }}>
                                <User size={20} />
                            </div>
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                right: 0,
                                width: '10px',
                                height: '10px',
                                backgroundColor: '#28c76f', // Success green
                                borderRadius: '50%',
                                border: '2px solid #fff'
                            }}></span>
                        </div>

                        {/* Dropdown Menu */}
                        {dropdownOpen && (
                            <div style={{
                                position: 'absolute',
                                top: '125%',
                                right: 0,
                                width: '160px',
                                backgroundColor: 'var(--bg-surface)',
                                borderRadius: 'var(--radius-md)',
                                boxShadow: '0 5px 25px rgba(0,0,0,0.1)',
                                padding: '0.5rem',
                                zIndex: 1000,
                                border: '1px solid var(--border-light)'
                            }}>
                                <div
                                    onClick={handleProfile}
                                    style={{
                                        padding: '0.6rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        color: 'var(--text-primary)',
                                        borderRadius: 'var(--radius-sm)',
                                        transition: 'background 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <UserCircle size={16} /> <span>Profile</span>
                                </div>
                                <div
                                    onClick={handleLogout}
                                    style={{
                                        padding: '0.6rem 1rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        color: '#ea5455', // Danger color
                                        borderRadius: 'var(--radius-sm)',
                                        transition: 'background 0.2s',
                                        marginTop: '0.25rem',
                                        borderTop: '1px solid var(--border-light)'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#fce4e4'}
                                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                >
                                    <LogOut size={16} /> <span>Logout</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Topbar;
