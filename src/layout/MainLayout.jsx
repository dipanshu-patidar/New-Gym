import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';

const MainLayout = ({ role }) => {
    const [collapsed, setCollapsed] = useState(window.innerWidth < 1024);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (mobile) setCollapsed(true);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => {
        setCollapsed(!collapsed);
    };

    return (
        <div className={`layout-wrapper ${collapsed ? 'sidebar-collapsed' : 'mobile-sidebar-open'}`}>
            {/* Mobile Overlay */}
            <div className="mobile-overlay" onClick={toggleSidebar} />

            {/* Sidebar */}
            <Sidebar role={role} collapsed={collapsed} toggleSidebar={toggleSidebar} isMobile={isMobile} />

            {/* Main Content */}
            <div className="layout-page">
                <Topbar toggleSidebar={toggleSidebar} collapsed={collapsed} />

                <div className="content-wrapper">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
