import { ROLES } from './roles';
import {
    LayoutDashboard,
    Dumbbell,
    Settings,
    CreditCard,
    FileText,
    Shield,
    User,
    LogOut,
    Users,
    Wallet,
    Calendar,
    Lock,
    ClipboardList,
    BarChart3,
    CheckCircle,
    Clock,
    Home,
    Menu
} from 'lucide-react';

export const MENU_CONFIG = {
    [ROLES.SUPER_ADMIN]: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        {
            label: 'Gyms / Branches',
            icon: Dumbbell,
            children: [
                { label: 'All Gyms', path: '/gyms/all' },
                { label: 'Add New Gym', path: '/gyms/add' },
                { label: 'Suspended Gyms', path: '/gyms/suspended' },
            ]
        },
        {
            label: 'SaaS Plans',
            icon: FileText,
            children: [
                { label: 'Plans List', path: '/plans/list' },
                { label: 'Create Plan', path: '/plans/create' },
                { label: 'Feature Toggles', path: '/plans/features' },
            ]
        },
        {
            label: 'Subscriptions',
            icon: CreditCard,
            children: [
                { label: 'Active Subscriptions', path: '/subscriptions/active' },
                { label: 'Expired / Due', path: '/subscriptions/expired' },
            ]
        },
        {
            label: 'Payments (B2B)',
            icon: Wallet,
            children: [
                { label: 'Revenue', path: '/payments/revenue' },
                { label: 'Invoices', path: '/payments/invoices' },
                { label: 'Payments', path: '/payments/payments' },
                { label: 'GST Reports', path: '/payments/gst-reports' },
            ]
        },
        {
            label: 'Global Settings',
            icon: Settings,
            children: [
                { label: 'General Settings', path: '/general-settings/general' },
                { label: 'Invoice Settings', path: '/general-settings/invoice' },
                { label: 'Hardware Settings', path: '/general-settings/hardware' },
            ]
        },
        {
            label: 'Audit & Logs',
            icon: Shield,
            children: [
                { label: 'Activity Logs', path: '/audit-logs/activity' },
                { label: 'Hardware Logs', path: '/audit-logs/hardware' },
                { label: 'Error Logs', path: '/audit-logs/errors' },
            ]
        },
        {
            label: 'Profile',
            icon: User,
            children: [
                { label: 'My Profile', path: '/profile/me' },
                { label: 'Logout', path: '/logout' },
            ]
        }
    ],

    [ROLES.BRANCH_ADMIN]: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        {
            label: 'Members',
            icon: Users,
            children: [
                { label: 'All Members', path: '/members/all' },
                { label: 'Add Member', path: '/members/add' },
                { label: 'Active Members', path: '/members/active' },
                { label: 'Due / Blocked Members', path: '/members/blocked' },
                { label: 'Expired Members', path: '/members/expired' },
            ]
        },
        {
            label: 'Memberships',
            icon: FileText,
            children: [
                { label: 'Membership Plans', path: '/memberships/plans' },
                { label: 'Assign Membership', path: '/memberships/assign' },
                { label: 'Upgrade / Renew', path: '/memberships/renew' },
            ]
        },
        {
            label: 'Benefit Wallet',
            icon: Wallet,
            children: [
                { label: 'Wallet Overview', path: '/wallet/overview' },
                { label: 'Credit Rules', path: '/wallet/rules' },
                { label: 'Usage History', path: '/wallet/history' },
            ]
        },
        {
            label: 'Bookings',
            icon: Calendar,
            children: [
                { label: 'Sauna Bookings', path: '/bookings/sauna' },
                { label: 'Ice Bath Bookings', path: '/bookings/icebath' },
                { label: 'Booking Calendar', path: '/bookings/calendar' },
            ]
        },
        {
            label: 'Payments & Invoices',
            icon: CreditCard,
            children: [
                { label: 'Invoices', path: '/branch-payments/invoices' },
                { label: 'Payments', path: '/branch-payments/list' },
                { label: 'Balance Due', path: '/branch-payments/due' },
                { label: 'GST Reports', path: '/branch-payments/gst' },
            ]
        },
        {
            label: 'Access Control',
            icon: Lock,
            children: [
                { label: 'Live Entry Logs', path: '/access/live' },
                { label: 'Blocked Attempts', path: '/access/blocked' },
                { label: 'Manual Override', path: '/access/override' },
            ]
        },
        {
            label: 'Lockers',
            icon: Lock,
            children: [
                { label: 'Locker List', path: '/lockers/list' },
                { label: 'Assign Locker', path: '/lockers/assign' },
                { label: 'Paid Lockers', path: '/lockers/paid' },
                { label: 'Free Lockers', path: '/lockers/free' },
            ]
        },
        {
            label: 'Staff & Trainers',
            icon: Users,
            children: [
                { label: 'Managers', path: '/staff/managers' },
                { label: 'Staff', path: '/staff/general' },
                { label: 'Trainers', path: '/staff/trainers' },
                { label: 'Trainer Assignments', path: '/staff/assignments' },
            ]
        },
        {
            label: 'Tasks',
            icon: ClipboardList,
            children: [
                { label: 'Task List', path: '/tasks/list' },
                { label: 'Assign Task', path: '/tasks/assign' },
                { label: 'Task Reports', path: '/tasks/reports' },
            ]
        },
        {
            label: 'Reports',
            icon: BarChart3,
            children: [
                { label: 'Member Reports', path: '/reports/members' },
                { label: 'Financial Reports', path: '/reports/financial' },
                { label: 'Usage Reports', path: '/reports/usage' },
            ]
        },
        {
            label: 'Settings',
            icon: Settings,
            children: [
                { label: 'Branch Settings', path: '/settings/branch' },
                { label: 'Hardware Settings', path: '/settings/hardware' },
                { label: 'Roles & Permissions', path: '/settings/roles' },
            ]
        },
        {
            label: 'Profile',
            icon: User,
            children: [
                { label: 'My Profile', path: '/profile/me' },
                { label: 'Logout', path: '/logout' },
            ]
        }
    ],

    [ROLES.MANAGER]: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        {
            label: 'Attendance',
            icon: Clock,
            children: [
                { label: 'Live Check-In Monitor', path: '/manager/attendance/live-checkin' },
                { label: 'Member Attendance Log', path: '/manager/attendance/today/member' },
                { label: 'Staff Attendance Log', path: '/manager/attendance/today/staff' },
            ]
        },
        {
            label: 'Members',
            icon: Users,
            children: [
                { label: 'Member List', path: '/manager/members/list' },
                { label: 'Member Status', path: '/manager/members/status' },
            ]
        },
        {
            label: 'Bookings',
            icon: Calendar,
            children: [
                { label: 'Booking Calendar', path: '/manager/bookings/calendar' },
                { label: 'Today’s Bookings', path: '/manager/bookings/today' },
            ]
        },
        {
            label: 'Tasks',
            icon: ClipboardList,
            children: [
                { label: 'Task List', path: '/manager/tasks/list' },
                { label: 'Assign Task', path: '/manager/tasks/assign' },
                { label: 'Task Status', path: '/manager/tasks/status' },
            ]
        },
        {
            label: 'Reports',
            icon: BarChart3,
            children: [
                { label: 'Daily Attendance Report', path: '/manager/reports/daily-attendance' },
                { label: 'Booking Report', path: '/manager/reports/booking' },
            ]
        },
        {
            label: 'Profile',
            icon: User,
            children: [
                { label: 'My Profile', path: '/profile/me' },
                { label: 'Logout', path: '/logout' },
            ]
        },
    ],

    [ROLES.STAFF]: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        {
            label: 'Attendance / Check-In',
            icon: Clock,
            children: [
                { label: 'Member Check-In', path: '/staff/attendance/check-in' },
                { label: 'Member Check-Out', path: '/staff/attendance/check-out' },
                { label: 'Today Check-Ins', path: '/staff/attendance/today' },
                { label: 'Blocked Entry Alerts', path: '/staff/attendance/blocked-alerts' },
            ]
        },
        {
            label: 'Members',
            icon: Users,
            children: [
                { label: 'Member Lookup', path: '/staff/members/lookup' },
                { label: 'Member Status', path: '/staff/members/status' },
            ]
        },
        {
            label: 'Lockers',
            icon: Lock,
            children: [
                { label: 'Assign Locker', path: '/staff/lockers/assign' },
                { label: 'Release Locker', path: '/staff/lockers/release' },
            ]
        },
        {
            label: 'Payments',
            icon: CreditCard,
            children: [
                { label: 'Collect Payment', path: '/staff/payments/collect' },
                { label: 'Payment History', path: '/staff/payments/history' },
            ]
        },
        {
            label: 'Tasks',
            icon: ClipboardList,
            children: [
                { label: 'My Tasks', path: '/staff/tasks/my-tasks' },
                { label: 'Task Status', path: '/staff/tasks/status' },
            ]
        },
        {
            label: 'Reports',
            icon: BarChart3,
            children: [
                { label: 'Daily Attendance Report', path: '/staff/reports/daily-attendance' },
                { label: 'Booking Report', path: '/staff/reports/booking' },
            ]
        },
        {
            label: 'Profile',
            icon: User,
            children: [
                { label: 'My Profile', path: '/profile/me' },
                { label: 'Logout', path: '/logout' },
            ]
        },
    ],

    [ROLES.TRAINER]: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        {
            label: 'Attendance',
            icon: Clock,
            children: [
                { label: 'Mark Workout Attendance', path: '/trainer/attendance/mark' },
                { label: 'Session History', path: '/trainer/attendance/history' },
            ]
        },
        {
            label: 'My Members',
            icon: Users,
            children: [
                { label: 'Assigned Members', path: '/trainer/members/assigned' },
                { label: 'Member Profile (Read-only)', path: '/trainer/members/profile-view' },
            ]
        },
        {
            label: 'Sessions',
            icon: Calendar,
            children: [
                { label: 'Session Calendar', path: '/trainer/sessions/calendar' },
                { label: 'Upcoming Sessions', path: '/trainer/sessions/upcoming' },
            ]
        },
        {
            label: 'Profile',
            icon: User,
            children: [
                { label: 'My Profile', path: '/profile/me' },
                { label: 'Logout', path: '/logout' },
            ]
        },
    ],

    [ROLES.MEMBER]: [
        { label: 'Home', path: '/home', icon: Home },
        { label: 'Check-In', path: '/check-in', icon: CheckCircle },
        { label: 'My Membership', path: '/membership', icon: FileText },
        { label: 'Wallet', path: '/wallet', icon: Wallet },
        { label: 'Bookings', path: '/bookings', icon: Calendar },
        { label: 'Payments', path: '/payments', icon: CreditCard },
        { label: 'Profile', path: '/profile/me', icon: User },
        { label: 'Logout', path: '/logout', icon: LogOut },
    ],
};
