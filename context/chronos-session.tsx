"use client";

import { SEED_USERS } from "@/lib/chronos/seed-data";
import {
  clearCurrentUserId,
  loadCurrentUserId,
  saveCurrentUserId
} from "@/lib/chronos/storage";
import { ChronosUser } from "@/types/chronos";
import { createContext, useContext, useEffect, useState } from "react";

interface ChronosSessionContextValue {
  users: ChronosUser[];
  currentUser: ChronosUser | null;
  isReady: boolean;
  login: (userId: string) => void;
  logout: () => void;
}

const ChronosSessionContext = createContext<ChronosSessionContextValue | null>(
  null
);

export function ChronosSessionProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState<ChronosUser | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // One-time read of localStorage on mount — window isn't available during SSR,
    // so this can't be a lazy useState initializer.
    const storedUserId = loadCurrentUserId();
    const user = SEED_USERS.find((u) => u.id === storedUserId) ?? null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentUser(user);
    setIsReady(true);
  }, []);

  const login = (userId: string) => {
    const user = SEED_USERS.find((u) => u.id === userId) ?? null;
    if (!user) return;
    saveCurrentUserId(user.id);
    setCurrentUser(user);
  };

  const logout = () => {
    clearCurrentUserId();
    setCurrentUser(null);
  };

  return (
    <ChronosSessionContext.Provider
      value={{ users: SEED_USERS, currentUser, isReady, login, logout }}
    >
      {children}
    </ChronosSessionContext.Provider>
  );
}

export function useChronosSession() {
  const context = useContext(ChronosSessionContext);
  if (!context) {
    throw new Error(
      "useChronosSession must be used within a ChronosSessionProvider"
    );
  }
  return context;
}
