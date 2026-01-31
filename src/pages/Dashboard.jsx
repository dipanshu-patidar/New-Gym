import React from 'react';
import { Users, DollarSign, Activity, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Welcome to your admin panel</p>
            </div>

            {/* Stats Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem'
            }}>
                <StatCard
                    title="Total Members"
                    value="1,240"
                    trend="+12%"
                    icon={Users}
                    color="#8e68e5"
                    bgColor="rgba(142, 104, 229, 0.1)"
                />
                <StatCard
                    title="Revenue (Monthly)"
                    value="$42,500"
                    trend="+5.2%"
                    icon={DollarSign}
                    color="#28c76f"
                    bgColor="rgba(40, 199, 111, 0.1)"
                />
                <StatCard
                    title="Active Sessions"
                    value="85"
                    trend="+18%"
                    icon={Activity}
                    color="#00cfe8"
                    bgColor="rgba(0, 207, 232, 0.1)"
                />
                <StatCard
                    title="Growth"
                    value="24.5%"
                    trend="+2%"
                    icon={TrendingUp}
                    color="#ff9f43"
                    bgColor="rgba(255, 159, 67, 0.1)"
                />
            </div>

            {/* Charts Section Placeholder */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repat(1, 1fr)', gap: '1.5rem' }}>
                <div style={{
                    backgroundColor: 'var(--bg-surface)',
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-sm)',
                    height: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    color: 'var(--text-secondary)'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: 'var(--text-primary)', width: '100%', textAlign: 'left' }}>Overview Statistics</h3>
                    <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'repeating-linear-gradient(45deg, #f8f7fa, #f8f7fa 10px, #ffffff 10px, #ffffff 20px)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        Chart Visualization Placeholder
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, trend, icon: Icon, color, bgColor }) => {
    return (
        <div style={{
            backgroundColor: 'var(--bg-surface)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between'
        }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500 }}>{title}</span>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>{value}</h3>
                <span style={{ fontSize: '0.8125rem', color: '#28c76f', fontWeight: 500 }}>{trend} vs last month</span>
            </div>
            <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '8px',
                backgroundColor: bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: color
            }}>
                <Icon size={24} />
            </div>
        </div>
    );
};

export default Dashboard;
