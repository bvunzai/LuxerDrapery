import type { Customer, Invoice, Quotation, User } from "./types";

export const USERS: User[] = [
  { id: 1, username: "admin", password: "luxer2024", role: "Administrator" },
  { id: 2, username: "staff", password: "drapery123", role: "Staff" },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: "C001", name: "Tendai Moyo", cell: "+263 77 123 4567", email: "tendai@email.com", address: "14 Borrowdale Rd, Harare", joined: "2025-03-10" },
  { id: "C002", name: "Rudo Chikwanda", cell: "+263 71 987 6543", email: "rudo@email.com", address: "7 Samora Machel Ave, Harare", joined: "2025-05-22" },
  { id: "C003", name: "Brian Mutasa", cell: "+263 73 456 7890", email: "brian.m@email.com", address: "32 Enterprise Rd, Harare", joined: "2025-08-14" },
  { id: "C004", name: "Chido Dube", cell: "+263 78 222 3344", email: "chido@email.com", address: "5 Churchill Ave, Harare", joined: "2025-11-01" },
  { id: "C005", name: "Farai Ncube", cell: "+263 77 555 6677", email: "farai@email.com", address: "21 Josiah Tongogara Ave, Bulawayo", joined: "2026-01-08" },
  { id: "C006", name: "Tsitsi Mahlangu", cell: "+263 71 300 1122", email: "tsitsi@email.com", address: "9 Jason Moyo Ave, Bulawayo", joined: "2026-02-14" },
  { id: "C007", name: "Kudzai Chirwa", cell: "+263 73 899 0011", email: "kudzai@email.com", address: "3 Fife St, Mutare", joined: "2026-03-03" },
];

export const INITIAL_INVOICES: Invoice[] = [
  { id: "INV-001", custId: "C001", desc: "Living room curtains – 4 windows", amount: 480, status: "paid", date: "2026-01-15" },
  { id: "INV-002", custId: "C002", desc: "Bedroom blackout curtains", amount: 320, status: "pending", date: "2026-02-08" },
  { id: "INV-003", custId: "C003", desc: "Office roller blinds × 6", amount: 750, status: "paid", date: "2026-03-01" },
  { id: "INV-004", custId: "C004", desc: "Sheer voile curtains – dining room", amount: 210, status: "overdue", date: "2026-03-20" },
  { id: "INV-005", custId: "C001", desc: "Pelmet boards – kitchen set", amount: 155, status: "pending", date: "2026-04-10" },
  { id: "INV-006", custId: "C005", desc: "Full lounge curtaining + tracks", amount: 630, status: "paid", date: "2026-04-22" },
  { id: "INV-007", custId: "C006", desc: "Roman blinds – master bedroom", amount: 290, status: "draft", date: "2026-05-05" },
  { id: "INV-008", custId: "C007", desc: "Eyelet curtains – study room", amount: 185, status: "paid", date: "2026-05-18" },
];

export const INITIAL_QUOTATIONS: Quotation[] = [
  { id: "QUO-001", custId: "C002", desc: "Full house curtaining – 8 rooms", amount: 1800, status: "sent", validUntil: "2026-06-30" },
  { id: "QUO-002", custId: "C003", desc: "Motorised blinds – boardroom", amount: 2200, status: "accepted", validUntil: "2026-07-15" },
  { id: "QUO-003", custId: "C004", desc: "Sheer + blackout layered set", amount: 950, status: "draft", validUntil: "2026-06-01" },
  { id: "QUO-004", custId: "C005", desc: "Outdoor shade panels × 4", amount: 760, status: "sent", validUntil: "2026-07-01" },
  { id: "QUO-005", custId: "C007", desc: "Office partition blinds", amount: 1100, status: "declined", validUntil: "2026-05-15" },
];

export const NEXT_IDS = { customer: 8, invoice: 9, quotation: 6 };
