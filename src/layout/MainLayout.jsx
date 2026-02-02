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
<<<<<<< HEAD
        <div className="min-h-screen bg-[var(--bg-body)]">
=======
        <div className={`layout-wrapper ${collapsed ? 'sidebar-collapsed' : 'mobile-sidebar-open'}`}>
            {/* Mobile Overlay */}
            <div className="mobile-overlay" onClick={toggleSidebar} />

>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b
            {/* Sidebar */}
            <Sidebar role={role} collapsed={collapsed} toggleSidebar={toggleSidebar} isMobile={isMobile} />

<<<<<<< HEAD
            {/* Main Content Area */}
            <div
                className={`flex flex-col min-h-screen transition-all duration-300 ${
                    collapsed ? 'md:ml-[var(--sidebar-collapsed-width)]' : 'md:ml-[var(--sidebar-width)]'
                }`}
            >
                <Topbar toggleSidebar={toggleSidebar} collapsed={collapsed} />

                <main className="flex-1 mt-[calc(var(--topbar-height)+32px)] md:mt-[var(--topbar-height)] p-4 md:p-6 pb-20">
                    {/* Page Content */}
                    <div className="max-w-[1600px] mx-auto w-full">
                        <Outlet />
                    </div>
                </main>
=======
            {/* Main Content */}
            <div className="layout-page">
                <Topbar toggleSidebar={toggleSidebar} collapsed={collapsed} />

                <div className="content-wrapper">
                    <Outlet />
                </div>
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b
            </div>
        </div>
    );
};

export default MainLayout;
