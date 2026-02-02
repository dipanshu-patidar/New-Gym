// --- MOCK DATA ---
let memberProfile = {
    id: 'MEM-2024-005',
    name: 'Vikram Malhotra',
    email: 'vikram.m@example.com',
    phone: '+91 98765 43214',
    role: 'MEMBER',
    avatar: 'V',
    joinedDate: '2024-04-10',
    status: 'Active',
    plan: 'Silver Plan',
    expiryDate: '2024-10-10',
    address: 'Juhu, Mumbai'
};

// Helper (Shared delay pattern)
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// --- PROFILE API ---
export const fetchMemberProfile = async () => {
    await delay();
    return { ...memberProfile };
};

export const updateMemberProfile = async (updated) => {
    await delay();
    memberProfile = { ...memberProfile, ...updated };
    return { ...memberProfile };
};
