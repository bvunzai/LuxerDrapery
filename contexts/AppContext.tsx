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
import * as api from "@/lib/api-client";
import type {
  ActivityItem,
  Customer,
  Invoice,
  ModalType,
  PageName,
  PreviewDoc,
  Quotation,
  RecordType,
  SafeUser,
} from "@/lib/types";

interface AppContextValue {
  currentUser: SafeUser | null;
  customers: Customer[];
  invoices: Invoice[];
  quotations: Quotation[];
  activity: ActivityItem[];
  loading: boolean;
  activePage: PageName;
  modal: { type: ModalType; data?: Customer | Invoice | Quotation } | null;
  preview: PreviewDoc | null;
  toast: { msg: string; type: "ok" | "err" | "" };
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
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

function prependActivity(setter: React.Dispatch<React.SetStateAction<ActivityItem[]>>, item: ActivityItem) {
  setter((prev) => [item, ...prev]);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<SafeUser | null>(null);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activePage, setActivePage] = useState<PageName>("dashboard");
  const [modal, setModal] = useState<AppContextValue["modal"]>(null);
  const [preview, setPreview] = useState<PreviewDoc | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" | "" }>({ msg: "", type: "" });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    async (username: string, password: string) => {
      setLoading(true);
      try {
        const data = await api.login(username, password);
        setCurrentUser(data.user);
        setCustomers(data.customers);
        setInvoices(data.invoices);
        setQuotations(data.quotations);
        setActivity(data.activity);
        return true;
      } catch {
        return false;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    if (currentUser) {
      try {
        const { activity: item } = await api.logActivity(
          "logout",
          `User "${currentUser.username}" logged out`,
        );
        prependActivity(setActivity, item);
      } catch {
        // still sign out locally if logging fails
      }
    }
    setCurrentUser(null);
    setCustomers([]);
    setInvoices([]);
    setQuotations([]);
    setActivity([]);
    setActivePage("dashboard");
  }, [currentUser]);

  const saveCustomer = useCallback(
    (id: string | null, data: Omit<Customer, "id" | "joined"> & { joined?: string }) => {
      if (!currentUser) return;

      void (async () => {
        try {
          if (id) {
            const { customer, activity: item } = await api.updateCustomer(id, data, currentUser.username);
            setCustomers((prev) => prev.map((c) => (c.id === id ? customer : c)));
            prependActivity(setActivity, item);
            showToast("Customer updated ✓", "ok");
          } else {
            const { customer, activity: item } = await api.createCustomer(data, currentUser.username);
            setCustomers((prev) => [...prev, customer]);
            prependActivity(setActivity, item);
            showToast("Customer added ✓", "ok");
          }
          setModal(null);
        } catch {
          showToast("Failed to save customer", "err");
        }
      })();
    },
    [currentUser, showToast],
  );

  const saveInvoice = useCallback(
    (id: string | null, data: Omit<Invoice, "id">) => {
      if (!currentUser) return;

      void (async () => {
        try {
          if (id) {
            const { invoice, activity: item } = await api.updateInvoice(id, data, currentUser.username);
            setInvoices((prev) => prev.map((i) => (i.id === id ? invoice : i)));
            prependActivity(setActivity, item);
            showToast("Invoice updated ✓", "ok");
          } else {
            const { invoice, activity: item } = await api.createInvoice(data, currentUser.username);
            setInvoices((prev) => [...prev, invoice]);
            prependActivity(setActivity, item);
            showToast("Invoice created ✓", "ok");
          }
          setModal(null);
        } catch {
          showToast("Failed to save invoice", "err");
        }
      })();
    },
    [currentUser, showToast],
  );

  const saveQuotation = useCallback(
    (id: string | null, data: Omit<Quotation, "id">) => {
      if (!currentUser) return;

      void (async () => {
        try {
          if (id) {
            const { quotation, activity: item } = await api.updateQuotation(id, data, currentUser.username);
            setQuotations((prev) => prev.map((q) => (q.id === id ? quotation : q)));
            prependActivity(setActivity, item);
            showToast("Quotation updated ✓", "ok");
          } else {
            const { quotation, activity: item } = await api.createQuotation(data, currentUser.username);
            setQuotations((prev) => [...prev, quotation]);
            prependActivity(setActivity, item);
            showToast("Quotation created ✓", "ok");
          }
          setModal(null);
        } catch {
          showToast("Failed to save quotation", "err");
        }
      })();
    },
    [currentUser, showToast],
  );

  const deleteRecord = useCallback(
    (type: RecordType, id: string, label: string) => {
      if (!currentUser) return;
      if (!confirm(`Delete "${label}"? This cannot be undone.`)) return;

      void (async () => {
        try {
          if (type === "customer") {
            const { activity: item } = await api.deleteCustomer(id, currentUser.username);
            setCustomers((prev) => prev.filter((x) => x.id !== id));
            prependActivity(setActivity, item);
          }
          if (type === "invoice") {
            const { activity: item } = await api.deleteInvoice(id, currentUser.username);
            setInvoices((prev) => prev.filter((x) => x.id !== id));
            prependActivity(setActivity, item);
          }
          if (type === "quotation") {
            const { activity: item } = await api.deleteQuotation(id, currentUser.username);
            setQuotations((prev) => prev.filter((x) => x.id !== id));
            prependActivity(setActivity, item);
          }
          showToast(`${label} deleted`, "ok");
        } catch {
          showToast(`Failed to delete ${label}`, "err");
        }
      })();
    },
    [currentUser, showToast],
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
    loading,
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
