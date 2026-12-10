"use client";

import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from "react";

interface ContactPanelState {
  isOpen: boolean;
  presetRole: string | null;
  open: (options?: { presetRole?: string | null }) => void;
  close: () => void;
  /** Internal: lets the panel sync with browser history without re-pushing. */
  setOpenState: (open: boolean) => void;
}

const ContactPanelContext = createContext<ContactPanelState | null>(null);

export function ContactPanelProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetRole, setPresetRole] = useState<string | null>(null);

  const open = useCallback((options?: { presetRole?: string | null }) => {
    setPresetRole(options?.presetRole ?? null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, presetRole, open, close, setOpenState: setIsOpen }),
    [isOpen, presetRole, open, close],
  );

  return <ContactPanelContext.Provider value={value}>{children}</ContactPanelContext.Provider>;
}

export function useContactPanel(): ContactPanelState {
  const context = useContext(ContactPanelContext);
  if (!context) throw new Error("useContactPanel must be used inside <ContactPanelProvider>");
  return context;
}
