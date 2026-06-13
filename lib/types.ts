export type UserRole = "Administrator" | "Staff";

export interface User {
  id: number;
  username: string;
  password: string;
  role: UserRole;
}

export type SafeUser = Omit<User, "password">;

export interface Customer {
  id: string;
  name: string;
  cell: string;
  email: string;
  address: string;
  joined: string;
}

export type InvoiceStatus = "pending" | "paid" | "overdue" | "draft";
export type QuotationStatus = "draft" | "sent" | "accepted" | "declined";
export type ActivityType = "login" | "logout" | "invoice" | "quote" | "customer";
export type PageName = "dashboard" | "customers" | "invoices" | "quotations" | "activitylog";
export type ModalType = "customer" | "invoice" | "quotation";
export type RecordType = "customer" | "invoice" | "quotation";

export interface Invoice {
  id: string;
  custId: string;
  desc: string;
  amount: number;
  status: InvoiceStatus;
  date: string;
}

export interface Quotation {
  id: string;
  custId: string;
  desc: string;
  amount: number;
  status: QuotationStatus;
  validUntil: string;
}

export interface ActivityItem {
  type: ActivityType;
  text: string;
  time: string;
}

export interface PreviewDoc {
  type: "invoice" | "quotation";
  id: string;
}
