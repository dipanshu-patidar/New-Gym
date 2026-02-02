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
        <div className="min-h-screen bg-[var(--bg-body)]">
            {/* Sidebar */}
            <Sidebar role={role} collapsed={collapsed} toggleSidebar={toggleSidebar} />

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
            </div>
        </div>
    );
};

export default MainLayout;
