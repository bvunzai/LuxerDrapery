"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  INITIAL_CUSTOMERS,
  INITIAL_INVOICES,
  INITIAL_QUOTATIONS,
  NEXT_IDS,
  USERS,
} from "@/lib/data";
import type {
  ActivityItem,
  ActivityType,
  Customer,
  Invoice,
  ModalType,
  PageName,
  PreviewDoc,
  Quotation,
  RecordType,
  User,
} from "@/lib/types";
import { nowLocale, pad, todayISO } from "@/lib/utils";

interface AppContextValue {
  currentUser: User | null;
  customers: Customer[];
  invoices: Invoice[];
  quotations: Quotation[];
  activity: ActivityItem[];
  activePage: PageName;
  modal: { type: ModalType; data?: Customer | Invoice | Quotation } | null;
  preview: PreviewDoc | null;
  toast: { msg: string; type: "ok" | "err" | "" };
  login: (username: string, password: string) => boolean;
  logout: () => void;
  setActivePage: (page: PageName) => void;
  openModal: (type: ModalType, data?: Customer | Invoice | Quotation) => void;
  closeModal: () => void;
  openPreview: (type: "invoice" | "quotation", id: string) => void;
  closePreview: () => void;
  showToast: (msg: string, type?: "ok" | "err") => void;
  getCustomer: (id: string) => Customer | undefined;
  saveCustomer: (id: string | null, data: Omit<Customer, "id" | "joined"> & { joined?: string }) => void;
  saveInvoice: (id: string | null, data: Omit<Invoice, "id">) => void;
  saveQuotation: (id: string | null, data: Omit<Quotation, "id">) => void;
  deleteRecord: (type: RecordType, id: string, label: string) => void;
  stats: { customers: number; invoices: number; revenue: number; quotes: number };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [quotations, setQuotations] = useState(INITIAL_QUOTATIONS);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [activePage, setActivePage] = useState<PageName>("dashboard");
  const [modal, setModal] = useState<AppContextValue["modal"]>(null);
  const [preview, setPreview] = useState<PreviewDoc | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" | "" }>({ msg: "", type: "" });
  const nextIds = useRef({ ...NEXT_IDS });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const addLog = useCallback((type: ActivityType, text: string) => {
    setActivity((prev) => [{ type, text, time: nowLocale() }, ...prev]);
  }, []);

  const showToast = useCallback((msg: string, type: "ok" | "err" | "" = "") => {
    setToast({ msg, type });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast({ msg: "", type: "" }), 2800);
  }, []);

  const getCustomer = useCallback(
    (id: string) => customers.find((c) => c.id === id),
    [customers],
  );

  const login = useCallback(
    (username: string, password: string) => {
      const found = USERS.find((u) => u.username === username && u.password === password);
      if (!found) return false;
      setCurrentUser(found);
      addLog("login", `User "${found.username}" logged in`);
      return true;
    },
    [addLog],
  );

  const logout = useCallback(() => {
    if (currentUser) {
      addLog("logout", `User "${currentUser.username}" logged out`);
    }
    setCurrentUser(null);
    setActivePage("dashboard");
  }, [currentUser, addLog]);

  const saveCustomer = useCallback(
    (id: string | null, data: Omit<Customer, "id" | "joined"> & { joined?: string }) => {
      if (!currentUser) return;
      if (id) {
        setCustomers((prev) =>
          prev.map((c) => (c.id === id ? { ...c, ...data } : c)),
        );
        addLog("customer", `Customer ${id} updated by ${currentUser.username}`);
        showToast("Customer updated ✓", "ok");
      } else {
        const newId = `C${pad(nextIds.current.customer++, 3)}`;
        setCustomers((prev) => [
          ...prev,
          { id: newId, ...data, joined: todayISO() },
        ]);
        addLog("customer", `Customer "${data.name}" (${newId}) added by ${currentUser.username}`);
        showToast("Customer added ✓", "ok");
      }
      setModal(null);
    },
    [currentUser, addLog, showToast],
  );

  const saveInvoice = useCallback(
    (id: string | null, data: Omit<Invoice, "id">) => {
      if (!currentUser) return;
      if (id) {
        setInvoices((prev) => prev.map((i) => (i.id === id ? { id, ...data } : i)));
        addLog("invoice", `Invoice ${id} updated by ${currentUser.username}`);
        showToast("Invoice updated ✓", "ok");
      } else {
        const newId = `INV-${pad(nextIds.current.invoice++, 3)}`;
        setInvoices((prev) => [...prev, { id: newId, ...data }]);
        addLog("invoice", `Invoice ${newId} created ($${data.amount}) by ${currentUser.username}`);
        showToast("Invoice created ✓", "ok");
      }
      setModal(null);
    },
    [currentUser, addLog, showToast],
  );

  const saveQuotation = useCallback(
    (id: string | null, data: Omit<Quotation, "id">) => {
      if (!currentUser) return;
      if (id) {
        setQuotations((prev) => prev.map((q) => (q.id === id ? { id, ...data } : q)));
        addLog("quote", `Quotation ${id} updated by ${currentUser.username}`);
        showToast("Quotation updated ✓", "ok");
      } else {
        const newId = `QUO-${pad(nextIds.current.quotation++, 3)}`;
        setQuotations((prev) => [...prev, { id: newId, ...data }]);
        addLog("quote", `Quotation ${newId} created ($${data.amount}) by ${currentUser.username}`);
        showToast("Quotation created ✓", "ok");
      }
      setModal(null);
    },
    [currentUser, addLog, showToast],
  );

  const deleteRecord = useCallback(
    (type: RecordType, id: string, label: string) => {
      if (!currentUser) return;
      if (!confirm(`Delete "${label}"? This cannot be undone.`)) return;
      if (type === "customer") setCustomers((prev) => prev.filter((x) => x.id !== id));
      if (type === "invoice") setInvoices((prev) => prev.filter((x) => x.id !== id));
      if (type === "quotation") setQuotations((prev) => prev.filter((x) => x.id !== id));
      const logType: ActivityType =
        type === "invoice" ? "invoice" : type === "quotation" ? "quote" : "customer";
      addLog(
        logType,
        `${type.charAt(0).toUpperCase() + type.slice(1)} ${id} deleted by ${currentUser.username}`,
      );
      showToast(`${label} deleted`, "ok");
    },
    [currentUser, addLog, showToast],
  );

  const stats = useMemo(
    () => ({
      customers: customers.length,
      invoices: invoices.length,
      revenue: invoices.filter((i) => i.status === "paid").reduce((a, b) => a + b.amount, 0),
      quotes: quotations.length,
    }),
    [customers, invoices, quotations],
  );

  const value: AppContextValue = {
    currentUser,
    customers,
    invoices,
    quotations,
    activity,
    activePage,
    modal,
    preview,
    toast,
    login,
    logout,
    setActivePage,
    openModal: (type, data) => setModal({ type, data }),
    closeModal: () => setModal(null),
    openPreview: (type, id) => setPreview({ type, id }),
    closePreview: () => setPreview(null),
    showToast,
    getCustomer,
    saveCustomer,
    saveInvoice,
    saveQuotation,
    deleteRecord,
    stats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
