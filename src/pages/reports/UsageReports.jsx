import React, { useState, useEffect } from 'react';
import { Activity, Clock, MapPin } from 'lucide-react';
import Card from '../../components/Card';
import { fetchUsageReports } from '../../api/branchAdminApi';

const UsageReports = () => {
    const [usageData, setUsageData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsage = async () => {
            setLoading(true);
            try {
                const data = await fetchUsageReports();
                setUsageData(data);
            } catch (error) {
                console.error("Failed to fetch usage reports:", error);
            } finally {
                setLoading(false);
            }
        };
        loadUsage();
    }, []);

    // Simple Heatmap Grid Mockup
    const HeatmapStub = () => (
        <div className="grid grid-cols-7 gap-1 mt-4">
             {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                 <div key={d} className="text-[10px] font-bold text-center text-slate-400 py-1 uppercase">{d}</div>
             ))}
             {Array.from({ length: 7 * 5 }).map((_, i) => {
                 const intensity = Math.random(); 
                 const bgClass = intensity > 0.8 ? 'bg-[#8e68e5]' : 
                                 intensity > 0.6 ? 'bg-purple-400' : 
                                 intensity > 0.4 ? 'bg-purple-300' :
                                 intensity > 0.2 ? 'bg-purple-200' : 'bg-slate-100 dark:bg-slate-800';
                 return (
                    <div key={i} className={`h-6 rounded-sm ${bgClass} opacity-80 hover:opacity-100 transition-opacity`} title="Activity Level"></div>
                 );
             })}
        </div>
    );

    if (loading || !usageData) return <div className="p-8 text-center text-slate-500">Loading analytics...</div>;

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
             <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Usage Analytics</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Facility utilization and footfall insights</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center p-4 border-l-4 border-l-blue-500">
                    <div className="mr-4 p-3 bg-blue-50 rounded-full">
                        <Activity className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Avg Daily Footfall</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{usageData.avgFootfall}</h3>
                    </div>
                </Card>
                <Card className="flex items-center p-4 border-l-4 border-l-orange-500">
                    <div className="mr-4 p-3 bg-orange-50 rounded-full">
                        <MapPin className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Peak Occupancy</p>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{usageData.peakOccupancy}</h3>
                    </div>
                </Card>
                <Card className="flex items-center p-4 border-l-4 border-l-purple-500">
                    <div className="mr-4 p-3 bg-purple-50 rounded-full">
                        <Clock className="w-6 h-6 text-[#8e68e5]" />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Peak Hours</p>
                        <div className="flex gap-1 mt-1">
                            {usageData.peakHours?.map(t => (
                                <span key={t} className="text-[10px] bg-purple-100 text-[#8e68e5] px-1.5 py-0.5 rounded font-bold">{t}</span>
                            ))}
                        </div>
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Traffic Heatmap (Last 30 Days)">
                    <p className="text-[11px] text-slate-500 mb-2">Darker cells indicate higher activity levels across the facility.</p>
                    <HeatmapStub />
                </Card>

                <Card title="Facility Popularity">
                    <div className="space-y-6 mt-4">
                        {usageData.facilityUsage?.map((fac) => (
                             <div key={fac.name}>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="font-bold text-slate-700 dark:text-slate-300">{fac.name}</span>
                                    <span className="text-slate-500 font-medium">{fac.users} visits</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full bg-[#8e68e5] rounded-full transition-all duration-1000" 
                                        style={{ width: `${Math.min(100, (fac.users / 1000) * 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default UsageReports;
