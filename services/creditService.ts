import { ADMIN_EMAIL, MONTHLY_CREDITS } from "../types";

const STORAGE_PREFIX = "caption_genie_credits_";

interface CreditData {
  amount: number;
  lastResetMonth: number; // 0-11
  lastResetYear: number;
}

export const getCredits = (email: string): number => {
  if (email === ADMIN_EMAIL) return Infinity;

  const key = `${STORAGE_PREFIX}${email}`;
  const storedData = localStorage.getItem(key);
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  if (!storedData) {
    // New user, initialize
    initializeCredits(email);
    return MONTHLY_CREDITS;
  }

  const data: CreditData = JSON.parse(storedData);

  // Check for monthly reset
  if (data.lastResetYear < currentYear || (data.lastResetYear === currentYear && data.lastResetMonth < currentMonth)) {
    // It's a new month, reset credits
    resetCredits(email);
    return MONTHLY_CREDITS;
  }

  return data.amount;
};

export const deductCredits = (email: string, cost: number): boolean => {
  if (email === ADMIN_EMAIL) return true;

  const current = getCredits(email);
  if (current < cost) return false;

  const newData: CreditData = {
    amount: current - cost,
    lastResetMonth: new Date().getMonth(),
    lastResetYear: new Date().getFullYear(),
  };

  localStorage.setItem(`${STORAGE_PREFIX}${email}`, JSON.stringify(newData));
  return true;
};

const initializeCredits = (email: string) => {
  const data: CreditData = {
    amount: MONTHLY_CREDITS,
    lastResetMonth: new Date().getMonth(),
    lastResetYear: new Date().getFullYear(),
  };
  localStorage.setItem(`${STORAGE_PREFIX}${email}`, JSON.stringify(data));
};

const resetCredits = (email: string) => {
  initializeCredits(email);
};

export const isUnlimitedUser = (email: string) => email === ADMIN_EMAIL;
