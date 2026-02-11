// data/regulation.ts
import { RegulatoryDocument } from '../types';

export const rulebooks: RegulatoryDocument[] = [
    { id: 'rb-001', title: 'CME Group Rulebook - Chapter 4: Trading Practices', date: '2024-08-01', type: 'Rulebook Section' },
    { id: 'rb-002', title: 'NYMEX Rulebook - Chapter 7: Clearing and Settlement', date: '2024-07-15', type: 'Rulebook Section' },
    { id: 'rb-003', title: 'COMEX Rulebook - Chapter 11: Delivery Procedures', date: '2024-06-20', type: 'Rulebook Section' },
];
export const filings: RegulatoryDocument[] = [
    { id: 'rf-001', title: 'Rule Filing 24-113: Amendments to Position Limits', date: '2024-08-10', type: 'SEC Filing' },
    { id: 'rf-002', title: 'Rule Filing 24-112: New Product Listing - Micro Ether Futures', date: '2024-08-02', type: 'CFTC Filing' },
];
export const notices: RegulatoryDocument[] = [
    { id: 'nt-001', title: 'Market Notice SER-9876: Holiday Trading Hours for Labor Day', date: '2024-08-15', type: 'Market Notice' },
    { id: 'nt-002', title: 'Clearing Advisory 24-332: Margin Update for Natural Gas Futures', date: '2024-08-14', type: 'Clearing Advisory' },
];
export const guidance: RegulatoryDocument[] = [
    { id: 'rg-001', title: 'Guidance on Position Limits and Exemptions', date: '2024-01-05', type: 'Interpretive Guidance' },
    { id: 'rg-002', title: 'Best Practices for Algorithmic Trading Systems', date: '2023-11-20', type: 'Best Practices' },
];
export const limits: RegulatoryDocument[] = [
    { id: 'pl-001', title: 'Spot Month Position Limits for Agricultural Futures', date: '2024-08-01', type: 'Limit Schedule' },
    { id: 'pl-002', title: 'Accountability Levels for Financial Futures', date: '2024-07-01', type: 'Accountability Level' },
];
export const advisories: RegulatoryDocument[] = [
    { id: 'ra-001', title: 'Advisory on Form 40/40S Submissions for FCMs', date: '2024-05-10', type: 'FCM Advisory' },
];
