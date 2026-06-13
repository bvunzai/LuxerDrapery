import type {
  ActivityItem,
  Customer,
  Invoice,
  Quotation,
  SafeUser,
} from "@/lib/types";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error((data as { error?: string }).error ?? "Request failed");
  }

  return data as T;
}

export interface LoginResponse {
  user: SafeUser;
  customers: Customer[];
  invoices: Invoice[];
  quotations: Quotation[];
  activity: ActivityItem[];
}

export function login(username: string, password: string) {
  return request<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });
}

export function logActivity(type: ActivityItem["type"], text: string) {
  return request<{ activity: ActivityItem }>("/api/activity", {
    method: "POST",
    body: JSON.stringify({ type, text }),
  });
}

export function createCustomer(
  data: Omit<Customer, "id" | "joined"> & { joined?: string },
  username: string,
) {
  return request<{ customer: Customer; activity: ActivityItem }>("/api/customers", {
    method: "POST",
    body: JSON.stringify({ data, username }),
  });
}

export function updateCustomer(
  id: string,
  data: Omit<Customer, "id" | "joined"> & { joined?: string },
  username: string,
) {
  return request<{ customer: Customer; activity: ActivityItem }>("/api/customers", {
    method: "PUT",
    body: JSON.stringify({ id, data, username }),
  });
}

export function deleteCustomer(id: string, username: string) {
  return request<{ id: string; activity: ActivityItem }>(`/api/customers/${id}`, {
    method: "DELETE",
    body: JSON.stringify({ username }),
  });
}

export function createInvoice(data: Omit<Invoice, "id">, username: string) {
  return request<{ invoice: Invoice; activity: ActivityItem }>("/api/invoices", {
    method: "POST",
    body: JSON.stringify({ data, username }),
  });
}

export function updateInvoice(id: string, data: Omit<Invoice, "id">, username: string) {
  return request<{ invoice: Invoice; activity: ActivityItem }>("/api/invoices", {
    method: "PUT",
    body: JSON.stringify({ id, data, username }),
  });
}

export function deleteInvoice(id: string, username: string) {
  return request<{ id: string; activity: ActivityItem }>(`/api/invoices/${id}`, {
    method: "DELETE",
    body: JSON.stringify({ username }),
  });
}

export function createQuotation(data: Omit<Quotation, "id">, username: string) {
  return request<{ quotation: Quotation; activity: ActivityItem }>("/api/quotations", {
    method: "POST",
    body: JSON.stringify({ data, username }),
  });
}

export function updateQuotation(id: string, data: Omit<Quotation, "id">, username: string) {
  return request<{ quotation: Quotation; activity: ActivityItem }>("/api/quotations", {
    method: "PUT",
    body: JSON.stringify({ id, data, username }),
  });
}

export function deleteQuotation(id: string, username: string) {
  return request<{ id: string; activity: ActivityItem }>(`/api/quotations/${id}`, {
    method: "DELETE",
    body: JSON.stringify({ username }),
  });
}
