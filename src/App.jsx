import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Login from './pages/Login';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import AllMembers from './pages/members/AllMembers';
import AddMember from './pages/members/AddMember';
import ActiveMembers from './pages/members/ActiveMembers';
import DueBlockedMembers from './pages/members/DueBlockedMembers';
import ExpiredMembers from './pages/members/ExpiredMembers';
import EditMember from './pages/members/EditMember';
import MembershipPlans from './pages/memberships/MembershipPlans';
import AssignMembership from './pages/memberships/AssignMembership';
import RenewMembership from './pages/memberships/RenewMembership';
import AllGyms from './pages/gyms/AllGyms';
import AddGym from './pages/gyms/AddGym';
import SuspendedGyms from './pages/gyms/SuspendedGyms';
import WalletOverview from './pages/wallet/WalletOverview';
import CreditRules from './pages/wallet/CreditRules';
import UsageHistory from './pages/wallet/UsageHistory';
import SaunaBookings from './pages/bookings/SaunaBookings';
import IceBathBookings from './pages/bookings/IceBathBookings';
import BookingCalendar from './pages/bookings/BookingCalendar';
import AllProducts from './pages/inventory/AllProducts';
import AddProduct from './pages/inventory/AddProduct';
import StockManagement from './pages/inventory/StockManagement';
import Invoices from './pages/payments/Invoices';
import Payments from './pages/payments/Payments';
import BalanceDue from './pages/payments/BalanceDue';
import GSTReports from './pages/payments/GSTReports';
import LiveEntryLogs from './pages/access/LiveEntryLogs';
import BlockedAttempts from './pages/access/BlockedAttempts';
import ManualOverride from './pages/access/ManualOverride';
import LockerList from './pages/lockers/LockerList';
import AssignLocker from './pages/lockers/AssignLocker';
import PaidLockers from './pages/lockers/PaidLockers';
import FreeLockers from './pages/lockers/FreeLockers';
import MemberReports from './pages/reports/MemberReports';
import FinancialReports from './pages/reports/FinancialReports';
import UsageReports from './pages/reports/UsageReports';
import Managers from './pages/staff/Managers';
import Staff from './pages/staff/Staff';
import Trainers from './pages/staff/Trainers';
import TrainerAssignments from './pages/staff/TrainerAssignments';
import TaskList from './pages/tasks/TaskList';
import AssignTask from './pages/tasks/AssignTask';
import TaskReports from './pages/tasks/TaskReports';
import BranchSettings from './pages/settings/BranchSettings';
import HardwareSettings from './pages/settings/HardwareSettings';
import RolesPermissions from './pages/settings/RolesPermissions';
import MyProfile from './pages/profile/MyProfile';
import { ROLES } from './config/roles';

function App() {
  // SIMULATED AUTH STATE
  // In a real app, this would come from a Context or Global Store (Redux/Zustand)
  const [currentRole, setCurrentRole] = useState(ROLES.BRANCH_ADMIN);

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login setRole={setCurrentRole} />} />

        {/* Protected Routes Wrapper */}
        <Route path="/*" element={<MainLayout role={currentRole} />}>
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* Members Module Routes */}
          <Route path="members/all" element={<AllMembers />} />
          <Route path="members/add" element={<AddMember />} />
          <Route path="members/edit/:id" element={<EditMember />} />
          <Route path="members/active" element={<ActiveMembers />} />
          <Route path="members/blocked" element={<DueBlockedMembers />} />
          <Route path="members/expired" element={<ExpiredMembers />} />

          {/* Memberships Module Routes */}
          <Route path="memberships/plans" element={<MembershipPlans />} />
          <Route path="memberships/assign" element={<AssignMembership />} />
          <Route path="memberships/renew" element={<RenewMembership />} />

          {/* Gyms Module Routes */}
          <Route path="gyms/all" element={<AllGyms />} />
          <Route path="gyms/add" element={<AddGym />} />
          <Route path="gyms/suspended" element={<SuspendedGyms />} />

          {/* Benefit Wallet Routes */}
          <Route path="wallet/overview" element={<WalletOverview />} />
          <Route path="wallet/rules" element={<CreditRules />} />
          <Route path="wallet/history" element={<UsageHistory />} />

          {/* Bookings Module Routes */}
          <Route path="bookings/sauna" element={<SaunaBookings />} />
          <Route path="bookings/icebath" element={<IceBathBookings />} />
          <Route path="bookings/calendar" element={<BookingCalendar />} />

          {/* Inventory Module Routes */}
          <Route path="inventory/products" element={<AllProducts />} />
          <Route path="inventory/add" element={<AddProduct />} />
          <Route path="inventory/stock" element={<StockManagement />} />

          {/* Payments & Invoices Routes */}
          <Route path="branch-payments/invoices" element={<Invoices />} />
          <Route path="branch-payments/list" element={<Payments />} />
          <Route path="branch-payments/due" element={<BalanceDue />} />
          <Route path="branch-payments/gst" element={<GSTReports />} />

          {/* Access Control Routes */}
          <Route path="access/live" element={<LiveEntryLogs />} />
          <Route path="access/blocked" element={<BlockedAttempts />} />
          <Route path="access/override" element={<ManualOverride />} />

          {/* Lockers Module Routes */}
          <Route path="lockers/list" element={<LockerList />} />
          <Route path="lockers/assign" element={<AssignLocker />} />
          <Route path="lockers/paid" element={<PaidLockers />} />
          <Route path="lockers/free" element={<FreeLockers />} />

           {/* Reports Module Routes */}
          <Route path="reports/members" element={<MemberReports />} />
          <Route path="reports/financial" element={<FinancialReports />} />
          <Route path="reports/usage" element={<UsageReports />} />

          {/* Staff Module Routes */}
          <Route path="staff/managers" element={<Managers />} />
          <Route path="staff/general" element={<Staff />} />
          <Route path="staff/trainers" element={<Trainers />} />
          <Route path="staff/assignments" element={<TrainerAssignments />} />

          {/* Tasks Module Routes */}
          <Route path="tasks/list" element={<TaskList />} />
          <Route path="tasks/assign" element={<AssignTask />} />
          <Route path="tasks/reports" element={<TaskReports />} />

          {/* Settings Module Routes */}
          <Route path="settings/branch" element={<BranchSettings />} />
          <Route path="settings/hardware" element={<HardwareSettings />} />
          <Route path="settings/roles" element={<RolesPermissions />} />

          {/* Profile & Logout Routes */}
          <Route path="profile/me" element={<MyProfile />} />
          <Route path="logout" element={<Navigate to="/login" replace />} />
        </Route>

        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
