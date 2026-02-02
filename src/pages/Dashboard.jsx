import React, { useState, useEffect } from 'react';
import { Users, DollarSign, Activity, TrendingUp } from 'lucide-react';
import { fetchDashboardCards } from '../api/superAdminApi';

const Dashboard = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardStats();
    }, []);

    const loadDashboardStats = async () => {
        setLoading(true);
        const data = await fetchDashboardCards();
        setStats(data);
        setLoading(false);
    };

    const getIcon = (title) => {
        switch (title) {
            case 'Total Gyms': return Users;
            case 'Total Revenue': return DollarSign;
            case 'Active Subscriptions': return Activity;
            case 'Growth Rate': return TrendingUp;
            default: return Activity;
        }
    };

    const getColor = (title) => {
        switch (title) {
            case 'Total Gyms': return '#8e68e5';
            case 'Total Revenue': return '#28c76f';
            case 'Active Subscriptions': return '#00cfe8';
            case 'Growth Rate': return '#ff9f43';
            default: return '#8e68e5';
        }
    };

    const getBgColor = (title) => {
        switch (title) {
            case 'Total Gyms': return 'rgba(142, 104, 229, 0.1)';
            case 'Total Revenue': return 'rgba(40, 199, 111, 0.1)';
            case 'Active Subscriptions': return 'rgba(0, 207, 232, 0.1)';
            case 'Growth Rate': return 'rgba(255, 159, 67, 0.1)';
            default: return 'rgba(142, 104, 229, 0.1)';
        }
    };

    if (loading) {
        return <div className="p-6 text-center">Loading dashboard stats...</div>;
    }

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
                {stats.map((stat, index) => (
                    <StatCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        trend={stat.trend}
                        icon={getIcon(stat.title)}
                        color={getColor(stat.title)}
                        bgColor={getBgColor(stat.title)}
                    />
                ))}
            </div>

            {/* Charts Section Placeholder */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1.5rem' }}>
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
