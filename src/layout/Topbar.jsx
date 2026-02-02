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
<<<<<<< HEAD
        <header className={`fixed top-0 right-0 z-[900] transition-all duration-300 left-0 ${
            collapsed ? 'md:left-[var(--sidebar-collapsed-width)]' : 'md:left-[var(--sidebar-width)]'
        } p-4 md:p-6 bg-[var(--bg-body)]`}>
=======
        <header className="topbar">
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b
            {/* Floating Card Design */}
            <div className="w-full h-full bg-[var(--bg-surface)] rounded-[var(--radius-md)] shadow-sm px-4 flex items-center justify-between">

                {/* Left Side */}
                <div className="flex items-center gap-3 md:gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 -ml-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-600"
                    >
                        <Menu size={22} />
                    </button>

<<<<<<< HEAD
                    <div className="hidden sm:flex items-center gap-2 text-slate-400">
                        <Search size={18} />
                        <span className="text-sm">Search records...</span>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-600">
                        <Bell size={20} />
                    </button>
=======
                </div>

                {/* Right Side */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b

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
