import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';

const MainLayout = ({ role }) => {
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed(!collapsed);
    };

    return (
        <div className="layout-wrapper" style={{ minHeight: '100vh', display: 'flex', backgroundColor: 'var(--bg-body)' }}>
            {/* Sidebar */}
            <Sidebar role={role} collapsed={collapsed} toggleSidebar={toggleSidebar} />

            {/* Main Content */}
            <div
                className="layout-page"
                style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    marginLeft: collapsed ? 'var(--sidebar-collapsed-width)' : 'var(--sidebar-width)',
                    transition: 'margin-left var(--transition-normal)'
                }}
            >
                <Topbar toggleSidebar={toggleSidebar} collapsed={collapsed} />

                <div className="content-wrapper" style={{
                    padding: 'calc(var(--topbar-height) + 1.5rem) 1.5rem 1.5rem 1.5rem',
                    minHeight: '100vh' // Ensure full height
                }}>
                    {/* This is where page content will render */}
                    <Outlet />

                    {/* Placeholder Content for Visualization if Outlet is empty */}
                    <div style={{ marginTop: '2rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                            Welcome, {role.replace('_', ' ')}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            Select a menu item from the sidebar to navigate.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
