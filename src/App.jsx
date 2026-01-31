import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import { ROLES } from './config/roles';

function App() {
  // SIMULATED AUTH STATE
  // In a real app, this would come from a Context or Global Store (Redux/Zustand)
  const [currentRole, setCurrentRole] = useState(ROLES.SUPER_ADMIN);

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login setRole={setCurrentRole} />} />

        {/* Protected Routes Wrapper */}
        <Route path="/*" element={<MainLayout role={currentRole} />}>
          <Route path="dashboard" element={<Dashboard />} />
          {/* All MainLayout/Dashboard routes fall through here */}
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
