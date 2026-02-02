import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { MENU_CONFIG } from '../config/menuConfig';
import { ChevronRight, ChevronDown, Circle } from 'lucide-react';

const Sidebar = ({ role, collapsed, toggleSidebar, isMobile }) => {
    const menus = MENU_CONFIG[role] || [];
    const location = useLocation();

    return (
<<<<<<< HEAD
        <>
            {/* Mobile Overlay */}
            {!collapsed && (
                <div 
                    className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[950] md:hidden transition-opacity duration-300"
                    onClick={toggleSidebar}
                />
            )}

            <aside
                className={`sidebar fixed left-0 top-0 h-full bg-white border-r border-slate-100 shadow-sm z-[1000] flex flex-col transition-transform duration-300 md:translate-x-0 ${
                    collapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'
                }`}
                style={{
                    width: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
                }}
            >
                {/* Sidebar Header */}
                <div className="h-[var(--topbar-height)] flex items-center px-6 border-b border-transparent">
                    {collapsed ? (
                        <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center text-white font-bold mx-auto">N</div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center text-white font-bold">N</div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">New Gym</span>
                        </div>
                    )}
                </div>

                {/* Menu Items */}
                <div className="flex-1 overflow-y-auto p-4 sidebar-menu-scroll">
                    <ul className="space-y-1">
                        {menus.length > 0 ? (
                            menus.map((item, index) => (
                                <MenuItem
                                    key={index}
                                    item={item}
                                    path={location.pathname}
                                    collapsed={collapsed}
                                />
                            ))
                        ) : (
                            <div className="p-4 text-center text-slate-400 text-xs text-secondary">
                                No menu access for this role.
                            </div>
                        )}
                    </ul>
                </div>
            </aside>
        </>
=======
        <aside className={`sidebar ${collapsed ? 'collapsed' : 'visible'}`}>
            {/* Sidebar Header */}
            <div style={{
                height: 'var(--topbar-height)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 1.5rem',
                justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
                borderBottom: '1px solid transparent'
            }}>
                {(collapsed && !isMobile) ? (
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'var(--primary-color)',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontWeight: 'bold'
                    }}>N</div>
                ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            background: 'var(--primary-color)',
                            borderRadius: '6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            fontWeight: 'bold',
                            flexShrink: 0
                        }}>N</div>
                        <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>
                            New Gym
                        </span>
                        {/* Mobile Close Button */}
                        {isMobile && (
                            <button onClick={toggleSidebar} style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}>
                                <Circle size={10} fill="var(--danger-color)" stroke="none" />
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Menu Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 0.75rem' }} className="sidebar-menu-scroll">
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {menus.map((item, index) => (
                        <MenuItem
                            key={index}
                            item={item}
                            path={location.pathname}
                            collapsed={collapsed && !isMobile}
                        />
                    ))}
                </ul>
            </div>
        </aside>
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b
    );
};

// Recursive Menu Item Component
const MenuItem = ({ item, path, collapsed }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    // Check if any child is active to keep menu open
    const isActive = item.path === path || (hasChildren && item.children.some(child => child.path === path));

    // Auto-expand if active, purely UI
    const Icon = item.icon;

    if (collapsed) {
        return (
            <li style={{ position: 'relative' }} title={item.label}>
                <div
                    className={`menu-link ${isActive ? 'active' : ''}`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        color: isActive ? '#fff' : 'var(--text-primary)',
                        backgroundColor: isActive ? 'var(--primary-color)' : 'transparent',
                        marginBottom: '0.25rem',
                        boxShadow: isActive ? '0 4px 8px rgba(142, 104, 229, 0.4)' : 'none'
                    }}
                >
                    {Icon && <Icon size={22} />}
                </div>
            </li>
        );
    }

    return (
        <li>
            {hasChildren ? (
                <>
                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.65rem 1rem',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            color: isActive ? 'var(--text-primary)' : 'var(--text-primary)',
                            backgroundColor: isOpen ? '#f3f2f5' : 'transparent',
                            transition: 'all var(--transition-fast)'
                        }}
                        className="menu-item-parent"
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {Icon && <Icon size={20} />}
                            <span style={{ fontSize: '0.95rem' }}>{item.label}</span>
                        </div>
                        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </div>

                    {isOpen && (
                        <ul style={{ paddingLeft: '1rem', marginTop: '0.25rem' }}>
                            {item.children.map((child, idx) => (
                                <SubMenuItem key={idx} child={child} path={path} />
                            ))}
                        </ul>
                    )}
                </>
            ) : (
                <NavLink
                    to={item.path}
                    style={({ isActive: isLinkActive }) => ({
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '0.65rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        color: isLinkActive ? '#fff' : 'var(--text-primary)',
                        backgroundColor: isLinkActive ? 'var(--primary-color)' : 'transparent',
                        // Stronger, matching shadow
                        boxShadow: isLinkActive ? '0 4px 14px rgba(142, 104, 229, 0.4)' : 'none',
                        transition: 'all var(--transition-fast)',
                        fontWeight: isLinkActive ? 500 : 400
                    })}
                >
                    {Icon && <Icon size={20} />}
                    <span style={{ fontSize: '0.95rem' }}>{item.label}</span>
                </NavLink>
            )}
        </li>
    );
};

const SubMenuItem = ({ child, path }) => {
    return (
        <li>
            <NavLink
                to={child.path}
                style={({ isActive }) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '0.5rem 1rem 0.5rem 1.5rem',
                    fontSize: '0.9rem',
                    color: isActive ? 'var(--primary-color)' : 'var(--text-primary)',
                    position: 'relative',
                    transition: 'all var(--transition-fast)',
                    textDecoration: 'none'
                })}
            >
                {({ isActive }) => (
                    <>
                        <Circle size={8} fill={isActive ? 'var(--primary-color)' : 'transparent'} strokeWidth={2} />
                        <span style={{ fontWeight: isActive ? 600 : 400 }}>{child.label}</span>
                    </>
                )}
            </NavLink>
        </li>
    );
};

export default Sidebar;
