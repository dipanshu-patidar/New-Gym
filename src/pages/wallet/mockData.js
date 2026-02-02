export const WALLET_STATS = {
    totalCredits: 2500,
    usedCredits: 850,
    remainingCredits: 1650,
    breakdown: {
        sauna: { total: 1000, used: 350 },
        iceBath: { total: 1500, used: 500 }
    }
};

export const MEMBER_WALLETS = [
    { id: 1, name: 'Alice Johnson', plan: 'Gold Plan', total: 100, used: 20, remaining: 80, status: 'Active' },
    { id: 2, name: 'Bob Smith', plan: 'Silver Plan', total: 50, used: 45, remaining: 5, status: 'Low Balance' },
    { id: 3, name: 'Charlie Brown', plan: 'Platinum Plan', total: 200, used: 0, remaining: 200, status: 'Active' },
    { id: 4, name: 'Diana Prince', plan: 'Gold Plan', total: 100, used: 100, remaining: 0, status: 'Empty' },
    { id: 5, name: 'Evan Wright', plan: 'Silver Plan', total: 50, used: 10, remaining: 40, status: 'Active' },
];

export const USAGE_HISTORY = [
    { id: 101, member: 'Alice Johnson', facility: 'Sauna', credits: 10, date: '2025-01-30 14:30', reference: 'BKG-001', status: 'Completed' },
    { id: 102, member: 'Bob Smith', facility: 'Ice Bath', credits: 15, date: '2025-01-29 09:15', reference: 'BKG-002', status: 'Completed' },
    { id: 103, member: 'Charlie Brown', facility: 'Sauna', credits: 10, date: '2025-01-28 18:00', reference: 'BKG-003', status: 'Cancelled' },
    { id: 104, member: 'Alice Johnson', facility: 'Ice Bath', credits: 15, date: '2025-01-28 10:00', reference: 'BKG-004', status: 'Completed' },
    { id: 105, member: 'Diana Prince', facility: 'Sauna', credits: 10, date: '2025-01-27 16:45', reference: 'BKG-005', status: 'Refunded' },
];

export const CREDIT_RULES = {
    pooling: true,
    validity: 'Duration of Membership',
    rollover: false,
    saunaCost: 10,
    iceBathCost: 15
};
