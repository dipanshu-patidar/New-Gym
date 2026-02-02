
// src/api/staff/lockerApi.js

// Mock Data
let lockers = [
    { id: 101, number: 'L-101', status: 'Available', assignee: null, assigneeId: null },
    { id: 102, number: 'L-102', status: 'Occupied', assignee: 'Jane Doe', assigneeId: 'MEM-202' },
    { id: 103, number: 'L-103', status: 'Maintenance', assignee: null, assigneeId: null },
    { id: 104, number: 'L-104', status: 'Available', assignee: null, assigneeId: null },
];

export const getLockers = async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [...lockers];
};

export const assignLocker = async (lockerId, memberId, memberName) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const lockerIndex = lockers.findIndex(l => l.id === parseInt(lockerId));

    if (lockerIndex > -1 && lockers[lockerIndex].status === 'Available') {
        lockers[lockerIndex] = {
            ...lockers[lockerIndex],
            status: 'Occupied',
            assignee: memberName,
            assigneeId: memberId
        };
        return { success: true, message: 'Locker assigned successfully', data: lockers[lockerIndex] };
    }
    return { success: false, message: 'Locker not available or not found' };
};

export const releaseLocker = async (lockerId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const lockerIndex = lockers.findIndex(l => l.id === parseInt(lockerId));

    if (lockerIndex > -1) {
        lockers[lockerIndex] = {
            ...lockers[lockerIndex],
            status: 'Available',
            assignee: null,
            assigneeId: null
        };
        return { success: true, message: 'Locker released successfully' };
    }
    return { success: false, message: 'Locker not found' };
};
