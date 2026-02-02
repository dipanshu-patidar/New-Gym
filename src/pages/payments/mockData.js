export const INVOICES = [
    { id: 'INV-2025-001', member: 'Alice Johnson', date: '2025-01-15', amount: 150.00, paid: 150.00, gst: 18.00, status: 'Paid', items: ['Gold Membership (1 Month)'] },
    { id: 'INV-2025-002', member: 'Bob Smith', date: '2025-01-20', amount: 300.00, paid: 100.00, gst: 36.00, status: 'Partially Paid', items: ['Personal Training (10 Sessions)'] },
    { id: 'INV-2025-003', member: 'Charlie Brown', date: '2025-01-28', amount: 50.00, paid: 0.00, gst: 6.00, status: 'Unpaid', items: ['Locker Rental (1 Month)'] },
    { id: 'INV-2025-004', member: 'Diana Prince', date: '2025-01-29', amount: 120.00, paid: 120.00, gst: 14.40, status: 'Paid', items: ['Yoga Class Package'] },
    { id: 'INV-2025-005', member: 'Evan Wright', date: '2025-02-01', amount: 45.00, paid: 0.00, gst: 5.40, status: 'Unpaid', items: ['Supplement: Whey Protein'] },
    { id: 'INV-2025-006', member: 'Fiona Gallagher', date: '2025-01-10', amount: 200.00, paid: 200.00, gst: 24.00, status: 'Paid', items: ['Silver Membership (3 Months)'] },
    { id: 'INV-2025-007', member: 'George Michael', date: '2025-01-05', amount: 1000.00, paid: 500.00, gst: 120.00, status: 'Partially Paid', items: ['Annual Platinum Membership'] },
];

export const PAYMENTS = [
    { id: 'TRX-99881', member: 'Alice Johnson', date: '2025-01-15', amount: 150.00, method: 'Credit Card', invoiceId: 'INV-2025-001' },
    { id: 'TRX-99882', member: 'Bob Smith', date: '2025-01-20', amount: 100.00, method: 'Cash', invoiceId: 'INV-2025-002' },
    { id: 'TRX-99883', member: 'Diana Prince', date: '2025-01-29', amount: 120.00, method: 'UPI', invoiceId: 'INV-2025-004' },
    { id: 'TRX-99884', member: 'Fiona Gallagher', date: '2025-01-10', amount: 200.00, method: 'Credit Card', invoiceId: 'INV-2025-006' },
    { id: 'TRX-99885', member: 'George Michael', date: '2025-01-05', amount: 500.00, method: 'Bank Transfer', invoiceId: 'INV-2025-007' },
];
