'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

/** Keeps the country picked on the board in step with the enquiry form. */
const TripContext = createContext<{ code: string; setCode: (code: string) => void } | null>(null);

export function TripProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState('CAN');
  return <TripContext.Provider value={{ code, setCode }}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const trip = useContext(TripContext);
  if (!trip) throw new Error('useTrip must be used inside TripProvider');
  return trip;
}
