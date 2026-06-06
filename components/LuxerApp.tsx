"use client";

import { useApp } from "@/contexts/AppContext";
import LoginScreen from "./LoginScreen";
import AppShell from "./AppShell";

export default function LuxerApp() {
  const { currentUser } = useApp();

  return currentUser ? <AppShell /> : <LoginScreen />;
}
