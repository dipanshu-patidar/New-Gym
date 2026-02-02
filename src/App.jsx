import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout & Pages
import Login from './pages/Login';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
<<<<<<< HEAD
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
=======

// Superadmin Pages
import AllGyms from './Superadmin/GymManagement/AllGyms';
import AddGym from './Superadmin/GymManagement/AddGym';
import SuspendedGyms from './Superadmin/GymManagement/SuspendedGyms';
import PlansList from './Superadmin/PlansManagement/PlansList';
import CreatePlan from './Superadmin/PlansManagement/CreatePlan';
import FeatureToggles from './Superadmin/PlansManagement/FeatureToggles';
import ActiveSubscriptions from './Superadmin/SubscriptionManagement/ActiveSubscriptions';
import ExpiredSubscriptions from './Superadmin/SubscriptionManagement/ExpiredSubscriptions';
import Revenue from './Superadmin/PaymentsB2B/Revenue';
import Invoices from './Superadmin/PaymentsB2B/Invoices';
import Payments from './Superadmin/PaymentsB2B/Payments';
import GstReports from './Superadmin/PaymentsB2B/GstReports';
import GeneralSettings from './Superadmin/GeneralSettings/GeneralSettings';
import InvoiceSettings from './Superadmin/GeneralSettings/InvoiceSettings';
import HardwareSettings from './Superadmin/GeneralSettings/HardwareSettings';
import ActivityLogs from './Superadmin/AuditLogs/ActivityLogs';
import HardwareLogs from './Superadmin/AuditLogs/HardwareLogs';
import ErrorLogs from './Superadmin/AuditLogs/ErrorLogs';
import SuperadminProfile from './Superadmin/Profile/MyProfile';
import ManagerProfile from './Manager/Profile/MyProfile';
import StaffProfile from './Staff/Profile/MyProfile';
import TrainerProfile from './Trainer/Profile/MyProfile';
import MemberProfilePage from './Member/Profile/MyProfile';
import { ROLES } from './config/roles';

// Manager Pages
import LiveCheckInMonitor from './Manager/Attendance/LiveCheckInMonitor';
import MemberAttendanceLog from './Manager/Attendance/TodayAttendance/MemberAttendanceLog';
import StaffAttendanceLog from './Manager/Attendance/TodayAttendance/StaffAttendanceLog';
import MemberList from './Manager/Members/MemberList';
import MemberStatus from './Manager/Members/MemberStatus';
import BookingCalendar from './Manager/Bookings/BookingCalendar';
import TodaysBookings from './Manager/Bookings/TodaysBookings';
import TaskList from './Manager/Tasks/TaskList';
import AssignTask from './Manager/Tasks/AssignTask';
import TaskStatus from './Manager/Tasks/TaskStatus';
import DailyAttendanceReport from './Manager/Reports/DailyAttendanceReport';
import BookingReport from './Manager/Reports/BookingReport';

// Staff Pages
import MemberCheckIn from './Staff/AttendanceCheckIn/MemberCheckIn';
import MemberCheckOut from './Staff/AttendanceCheckIn/MemberCheckOut';
import TodaysCheckIns from './Staff/AttendanceCheckIn/TodaysCheckIns';
import BlockedEntryAlerts from './Staff/AttendanceCheckIn/BlockedEntryAlerts';
import MemberLookup from './Staff/Members/MemberLookup';
import MemberProfile from './Staff/Members/MemberProfile';
import MemberStatusStaff from './Staff/Members/MemberStatus';
import AssignLocker from './Staff/Lockers/AssignLocker';
import ReleaseLocker from './Staff/Lockers/ReleaseLocker';
import CollectPayment from './Staff/Payments/CollectPayment';
import PaymentHistory from './Staff/Payments/PaymentHistory';
import MyTasks from './Staff/Tasks/MyTasks';
import TaskStatusStaff from './Staff/Tasks/TaskStatus';
import DailyAttendanceReportStaff from './Staff/Reports/DailyAttendanceReport';
import BookingReportStaff from './Staff/Reports/BookingReport';

// Trainer Pages
import MarkWorkoutAttendance from './Trainer/Attendance/MarkWorkoutAttendance';
import SessionHistory from './Trainer/Attendance/SessionHistory';
import AssignedMembers from './Trainer/Members/AssignedMembers';
import MemberProfileView from './Trainer/Members/MemberProfileView';
import SessionCalendar from './Trainer/Sessions/SessionCalendar';
import UpcomingSessions from './Trainer/Sessions/UpcomingSessions';

// Member Pages
import MemberDashboard from './Member/Dashboard/MemberDashboard';
import MemberCheckInPage from './Member/CheckIn/MemberCheckIn';
import MyMembership from './Member/Membership/MyMembership';
import MemberWallet from './Member/Wallet/MemberWallet';
import MemberBookings from './Member/Bookings/MemberBookings';
import MemberPayments from './Member/Payments/MemberPayments';

// --- PROFILE DISPATCHER ---
const ProfileDispatcher = ({ role }) => {
  switch (role) {
    case ROLES.SUPER_ADMIN: return <SuperadminProfile />;
    case ROLES.MANAGER: return <ManagerProfile />;
    case ROLES.STAFF: return <StaffProfile />;
    case ROLES.TRAINER: return <TrainerProfile />;
    case ROLES.MEMBER: return <MemberProfilePage />;
    default: return <Navigate to="/dashboard" />;
  }
};

// Config & Styles
import './styles/GlobalDesign.css';

export default function App() {
  const [currentRole, setCurrentRole] = useState(ROLES.TRAINER);
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b

  return (
    <Routes>
      {/* 1. PUBLIC ROUTES */}
      <Route path="/login" element={<Login setRole={setCurrentRole} />} />

<<<<<<< HEAD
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
=======
      {/* 2. PROTECTED ROUTES (WRAPPED IN LAYOUT) */}
      <Route element={<MainLayout role={currentRole} />}>
        {/* Index Redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
>>>>>>> 37888ea68485914610cb66fd2c2e93b72f51ed1b

        {/* Superadmin Features */}
        <Route path="gyms/all" element={<AllGyms />} />
        <Route path="gyms/add" element={<AddGym />} />
        <Route path="gyms/suspended" element={<SuspendedGyms />} />
        <Route path="plans/list" element={<PlansList />} />
        <Route path="plans/create" element={<CreatePlan />} />
        <Route path="plans/features" element={<FeatureToggles />} />
        <Route path="subscriptions/active" element={<ActiveSubscriptions />} />
        <Route path="subscriptions/expired" element={<ExpiredSubscriptions />} />
        <Route path="payments/revenue" element={<Revenue />} />
        <Route path="payments/invoices" element={<Invoices />} />
        <Route path="payments/payments" element={<Payments />} />
        <Route path="payments/gst-reports" element={<GstReports />} />
        <Route path="general-settings/general" element={<GeneralSettings />} />
        <Route path="general-settings/invoice" element={<InvoiceSettings />} />
        <Route path="general-settings/hardware" element={<HardwareSettings />} />
        <Route path="audit-logs/activity" element={<ActivityLogs />} />
        <Route path="audit-logs/hardware" element={<HardwareLogs />} />
        <Route path="audit-logs/errors" element={<ErrorLogs />} />

        {/* Manager Features */}
        <Route path="manager/attendance/live-checkin" element={<LiveCheckInMonitor />} />
        <Route path="manager/attendance/today/member" element={<MemberAttendanceLog />} />
        <Route path="manager/attendance/today/staff" element={<StaffAttendanceLog />} />
        <Route path="manager/members/list" element={<MemberList />} />
        <Route path="manager/members/status" element={<MemberStatus />} />
        <Route path="manager/bookings/calendar" element={<BookingCalendar />} />
        <Route path="manager/bookings/today" element={<TodaysBookings />} />
        <Route path="manager/tasks/list" element={<TaskList />} />
        <Route path="manager/tasks/assign" element={<AssignTask />} />
        <Route path="manager/tasks/status" element={<TaskStatus />} />
        <Route path="manager/reports/daily-attendance" element={<DailyAttendanceReport />} />
        <Route path="manager/reports/booking" element={<BookingReport />} />

        {/* Staff Features */}
        <Route path="staff/attendance/check-in" element={<MemberCheckIn />} />
        <Route path="staff/attendance/check-out" element={<MemberCheckOut />} />
        <Route path="staff/attendance/today" element={<TodaysCheckIns />} />
        <Route path="staff/attendance/blocked-alerts" element={<BlockedEntryAlerts />} />
        <Route path="staff/members/lookup" element={<MemberLookup />} />
        <Route path="staff/members/:id" element={<MemberProfile />} />
        <Route path="staff/members/status" element={<MemberStatusStaff />} />
        <Route path="staff/lockers/assign" element={<AssignLocker />} />
        <Route path="staff/lockers/release" element={<ReleaseLocker />} />
        <Route path="staff/payments/collect" element={<CollectPayment />} />
        <Route path="staff/payments/history" element={<PaymentHistory />} />
        <Route path="staff/tasks/my-tasks" element={<MyTasks />} />
        <Route path="staff/tasks/status" element={<TaskStatusStaff />} />
        <Route path="staff/reports/daily-attendance" element={<DailyAttendanceReportStaff />} />
        <Route path="staff/reports/booking" element={<BookingReportStaff />} />

        {/* Branch Admin Features (Mapping to existing components) */}
        <Route path="lockers/assign" element={<AssignLocker />} />
        <Route path="lockers/release" element={<ReleaseLocker />} />

        {/* Trainer Features */}
        <Route path="trainer/attendance/mark" element={<MarkWorkoutAttendance />} />
        <Route path="trainer/attendance/history" element={<SessionHistory />} />
        <Route path="trainer/members/assigned" element={<AssignedMembers />} />
        <Route path="trainer/members/profile-view" element={<MemberProfileView />} />
        <Route path="trainer/sessions/calendar" element={<SessionCalendar />} />
        <Route path="trainer/sessions/upcoming" element={<UpcomingSessions />} />

        {/* Member Features */}
        <Route path="home" element={<MemberDashboard />} />
        <Route path="check-in" element={<MemberCheckInPage />} />
        <Route path="membership" element={<MyMembership />} />
        <Route path="wallet" element={<MemberWallet />} />
        <Route path="bookings" element={<MemberBookings />} />
        <Route path="payments" element={<MemberPayments />} />

        {/* Global / Profile */}
        <Route path="profile/me" element={<ProfileDispatcher role={currentRole} />} />
      </Route>

      {/* 3. FALLBACK */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
