import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Filter, Activity } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { fetchBookingCalendar } from '../../api/branchAdminApi';

const BookingCalendar = () => {
    const [view, setView] = useState('week');
    const [calendarData, setCalendarData] = useState({ slots: [], bookings: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadCalendar = async () => {
            setLoading(true);
            try {
                const data = await fetchBookingCalendar();
                setCalendarData(data);
            } catch (error) {
                console.error("Failed to fetch calendar:", error);
            } finally {
                setLoading(false);
            }
        };
        loadCalendar();
    }, []);

    const days = ['Mon, Jan 27', 'Tue, Jan 28', 'Wed, Jan 29', 'Thu, Jan 30', 'Fri, Jan 31', 'Sat, Feb 01', 'Sun, Feb 02'];
    
    // Fallback slots if API returns empty
    const slots = calendarData.slots?.length > 0 ? calendarData.slots : [
        { time: '06:00 AM' }, { time: '07:00 AM' }, { time: '08:00 AM' }, { time: '09:00 AM' },
        { time: '10:00 AM' }, { time: '04:00 PM' }, { time: '05:00 PM' }, { time: '06:00 PM' }
    ];

    const getBooking = (time, dayIdx) => {
        return calendarData.bookings?.find(b => b.time === time && b.dayIdx === dayIdx);
    };

    return (
        <div className="space-y-6 animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Booking Calendar</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Schedule view for all facilities</p>
                </div>
                <div className="flex gap-2">
                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                        <button onClick={() => setView('day')} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'day' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>Day</button>
                        <button onClick={() => setView('week')} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${view === 'week' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>Week</button>
                    </div>
                    <Button variant="outline" icon={Filter}>Facilities</Button>
                </div>
            </div>

            <Card className="p-0 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" icon={ChevronLeft} className="!p-1" />
                        <span className="font-semibold text-slate-900 dark:text-white">February 2026</span>
                        <Button variant="ghost" size="sm" icon={ChevronRight} className="!p-1" />
                    </div>
                    {loading && <Activity className="w-4 h-4 text-[#8e68e5] animate-spin" />}
                    <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-[#8e68e5]"></div>
                            <span className="text-slate-600 dark:text-slate-400 text-xs">Sauna</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                            <span className="text-slate-600 dark:text-slate-400 text-xs">Ice Bath</span>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="min-w-[800px]">
                        <div className="grid grid-cols-8 border-b border-slate-200 dark:border-slate-700">
                            <div className="p-3 text-[10px] font-bold text-slate-400 bg-slate-50 dark:bg-slate-800 uppercase tracking-wider">Time</div>
                            {days.map((day, i) => (
                                <div key={i} className={`p-3 text-xs font-bold text-center border-l border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400`}>
                                    {day}
                                </div>
                            ))}
                        </div>
                        
                        {slots.map((slot, i) => (
                            <div key={i} className="grid grid-cols-8 border-b border-slate-100 dark:border-slate-800 h-16">
                                <div className="p-2 text-[10px] font-medium text-slate-400 text-center flex items-center justify-center border-r border-slate-100 dark:border-slate-800">
                                    {slot.time}
                                </div>
                                {days.map((_, dayIdx) => {
                                    const booking = getBooking(slot.time, dayIdx);
                                    return (
                                        <div key={dayIdx} className="border-l border-slate-100 dark:border-slate-800 relative p-1 group">
                                            {booking && (
                                                <div className={`w-full h-full rounded px-2 py-1 text-[10px] cursor-pointer transition-all hover:scale-[1.02] hover:shadow-md
                                                    ${booking.facility === 'Sauna' ? 'bg-[#8e68e5]/10 border border-[#8e68e5]/20 text-[#8e68e5]' : 'bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-100 dark:border-cyan-900/30 text-cyan-600 dark:text-cyan-400'}
                                                `}>
                                                    <p className="font-bold truncate">{booking.member}</p>
                                                    <p className="opacity-80 truncate uppercase font-medium">{booking.facility}</p>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default BookingCalendar;
