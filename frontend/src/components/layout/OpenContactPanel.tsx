"use client";

import { useEffect } from "react";

import { useContactPanel } from "./ContactContext";

export function OpenContactPanel() {
  const { setOpenState } = useContactPanel();
  useEffect(() => {
    setOpenState(true);
  }, [setOpenState]);
  return null;
}
