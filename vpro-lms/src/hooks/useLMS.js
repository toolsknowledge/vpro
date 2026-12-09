import { useContext } from 'react';
import { LMSContext } from '../context/LMSContext';

export default function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used inside <LMSProvider>');
  return ctx;
}
