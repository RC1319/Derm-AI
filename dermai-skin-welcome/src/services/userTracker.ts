// src/services/userTracker.ts

export interface LoginRecord {
  timestamp: string;
  userAgent: string;
  ipPlaceholder?: string;
}

export interface ScanRecord {
  id: string;
  timestamp: string;
  result: "Benign" | "Malignant";
  lesionType: string;
  confidence: number;
  riskLevel: string;
}

export interface UserProfileData {
  id: string;
  email: string;
  createdAt: string;
  lastLoginAt: string;
  totalLogins: number;
  totalScans: number;
  loginHistory: LoginRecord[];
  scanHistory: ScanRecord[];
}

const STORAGE_PREFIX = "dermai_user_data_";
const ALL_USERS_LIST_KEY = "dermai_all_users_list";

/**
 * Gets or initializes user activity data from localStorage
 */
export function getUserProfile(email: string): UserProfileData {
  if (!email) {
    return {
      id: "guest",
      email: "guest@example.com",
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString(),
      totalLogins: 1,
      totalScans: 0,
      loginHistory: [],
      scanHistory: [],
    };
  }

  const normalized = email.trim().toLowerCase();
  const key = `${STORAGE_PREFIX}${normalized}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error("Error reading user profile:", e);
  }

  // Create new profile
  const newProfile: UserProfileData = {
    id: "user_" + Math.random().toString(36).substring(2, 9),
    email: normalized,
    createdAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
    totalLogins: 0,
    totalScans: 0,
    loginHistory: [],
    scanHistory: [],
  };
  saveUserProfile(newProfile);
  registerUserInGlobalList(normalized);
  return newProfile;
}

/**
 * Saves user profile to localStorage
 */
export function saveUserProfile(profile: UserProfileData): void {
  const key = `${STORAGE_PREFIX}${profile.email.toLowerCase()}`;
  try {
    localStorage.setItem(key, JSON.stringify(profile));
  } catch (e) {
    console.error("Error saving user profile:", e);
  }
}

/**
 * Tracks and logs a new login event for the user
 */
export function recordUserLogin(email: string): UserProfileData {
  const profile = getUserProfile(email);
  const now = new Date().toISOString();

  profile.lastLoginAt = now;
  profile.totalLogins = (profile.totalLogins || 0) + 1;

  const newLoginRecord: LoginRecord = {
    timestamp: now,
    userAgent: navigator.userAgent.includes("Mobile") ? "Mobile Browser" : "Desktop Browser (Windows/Chrome)",
  };

  profile.loginHistory = [newLoginRecord, ...(profile.loginHistory || [])].slice(0, 20); // Keep last 20
  saveUserProfile(profile);
  registerUserInGlobalList(profile.email);

  return profile;
}

/**
 * Tracks a skin scan analysis result
 */
export function recordUserScan(email: string, scan: Omit<ScanRecord, "id" | "timestamp">): void {
  const profile = getUserProfile(email);
  const now = new Date().toISOString();

  const newScan: ScanRecord = {
    id: "scan_" + Date.now().toString(36),
    timestamp: now,
    ...scan,
  };

  profile.totalScans = (profile.totalScans || 0) + 1;
  profile.scanHistory = [newScan, ...(profile.scanHistory || [])].slice(0, 30); // Keep last 30 scans
  saveUserProfile(profile);
}

/**
 * Registers user in global directory for aggregate stats
 */
function registerUserInGlobalList(email: string): void {
  try {
    const raw = localStorage.getItem(ALL_USERS_LIST_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem(ALL_USERS_LIST_KEY, JSON.stringify(list));
    }
  } catch {}
}

/**
 * Returns all tracked users across the application
 */
export function getAllTrackedUsers(): UserProfileData[] {
  try {
    const raw = localStorage.getItem(ALL_USERS_LIST_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    return list.map((email) => getUserProfile(email));
  } catch {
    return [];
  }
}
