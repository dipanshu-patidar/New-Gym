export const MANAGERS = [
    { id: 'MGR-001', name: 'Sarah Connor', email: 'sarah.c@gym.com', phone: '+1 555-0101', branch: 'Downtown Hub', status: 'Active', joinedDate: '2023-01-15' },
    { id: 'MGR-002', name: 'Kyle Reese', email: 'kyle.r@gym.com', phone: '+1 555-0102', branch: 'Westside Gym', status: 'Active', joinedDate: '2023-03-20' },
    { id: 'MGR-003', name: 'Peter Silberman', email: 'peter.s@gym.com', phone: '+1 555-0103', branch: 'North Beach', status: 'Inactive', joinedDate: '2022-11-10' },
];

export const STAFF = [
    { id: 'STF-101', name: 'John Doe', role: 'Front Desk', branch: 'Downtown Hub', shift: 'Morning', status: 'Active' },
    { id: 'STF-102', name: 'Jane Smith', role: 'Operations', branch: 'Downtown Hub', shift: 'Evening', status: 'Active' },
    { id: 'STF-103', name: 'Mike Johnson', role: 'Maintenance', branch: 'Westside Gym', shift: 'Morning', status: 'Active' },
    { id: 'STF-104', name: 'Emily Davis', role: 'Front Desk', branch: 'Westside Gym', shift: 'Evening', status: 'Inactive' },
];

export const TRAINERS = [
    { id: 'TRN-201', name: 'Arnold S.', specialization: 'Bodybuilding', branch: 'Downtown Hub', clients: 12, status: 'Active' },
    { id: 'TRN-202', name: 'Franco C.', specialization: 'Powerlifting', branch: 'Downtown Hub', clients: 8, status: 'Active' },
    { id: 'TRN-203', name: 'Lou F.', specialization: 'Cardio / HIIT', branch: 'Westside Gym', clients: 15, status: 'Active' },
    { id: 'TRN-204', name: 'Ronnie C.', specialization: 'Strength', branch: 'North Beach', clients: 0, status: 'Inactive' },
];

export const TRAINER_ASSIGNMENTS = [
    { id: 'ASG-001', trainerId: 'TRN-201', member: 'Alice Johnson', plan: 'Platinum Plan', since: '2025-01-10', status: 'Active' },
    { id: 'ASG-002', trainerId: 'TRN-201', member: 'Bob Smith', plan: 'Gold Plan', since: '2025-01-15', status: 'Active' },
    { id: 'ASG-003', trainerId: 'TRN-202', member: 'Charlie Brown', plan: 'Silver Plan', since: '2025-02-01', status: 'Active' },
];
