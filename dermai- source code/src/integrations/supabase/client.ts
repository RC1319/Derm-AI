import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';
import { recordUserLogin } from '@/services/userTracker';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || "placeholder-key";

const rawSupabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  }
});

const LOCAL_USERS_KEY = "dermai_local_users";
const LOCAL_SESSION_KEY = "dermai_local_session";

const listeners: Array<(event: string, session: any) => void> = [];

function getLocalUsers(): Record<string, { email: string; passwordHash: string; id: string }> {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveLocalUsers(users: Record<string, any>) {
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
}

function getLocalSession() {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function setLocalSession(session: any) {
  if (session) {
    localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(session));
    if (session.user?.email) {
      try {
        recordUserLogin(session.user.email);
      } catch (e) {
        console.error("Login tracking error:", e);
      }
    }
  } else {
    localStorage.removeItem(LOCAL_SESSION_KEY);
  }
  listeners.forEach(cb => {
    try {
      cb(session ? "SIGNED_IN" : "SIGNED_OUT", session);
    } catch (e) {
      console.error("Auth listener error:", e);
    }
  });
}

export const supabase = {
  ...rawSupabase,
  auth: {
    async signUp({ email, password, options }: { email: string; password?: string; options?: any }) {
      const normalizedEmail = email.trim().toLowerCase();
      const users = getLocalUsers();

      const existing = users[normalizedEmail];
      if (existing) {
        if (password && existing.passwordHash === password) {
          const session = {
            user: { id: existing.id, email: existing.email },
            access_token: "local-token-" + Date.now(),
          };
          setLocalSession(session);
          return { data: { user: session.user, session }, error: null };
        }
      }

      const newUser = {
        id: "user_" + Math.random().toString(36).substring(2, 11),
        email: normalizedEmail,
        passwordHash: password || "",
      };
      users[normalizedEmail] = newUser;
      saveLocalUsers(users);

      const session = {
        user: { id: newUser.id, email: newUser.email },
        access_token: "local-token-" + Date.now(),
      };
      setLocalSession(session);

      return {
        data: { user: session.user, session },
        error: null
      };
    },

    async signInWithPassword({ email, password }: { email: string; password?: string }) {
      const normalizedEmail = email.trim().toLowerCase();
      const users = getLocalUsers();
      const user = users[normalizedEmail];

      if (!user) {
        const newUser = {
          id: "user_" + Math.random().toString(36).substring(2, 11),
          email: normalizedEmail,
          passwordHash: password || "",
        };
        users[normalizedEmail] = newUser;
        saveLocalUsers(users);

        const session = {
          user: { id: newUser.id, email: newUser.email },
          access_token: "local-token-" + Date.now(),
        };
        setLocalSession(session);
        return { data: { user: session.user, session }, error: null };
      }

      if (user.passwordHash && password && user.passwordHash !== password) {
        return {
          data: { user: null, session: null },
          error: { message: "Incorrect password. Please try again." }
        };
      }

      const session = {
        user: { id: user.id, email: user.email },
        access_token: "local-token-" + Date.now(),
      };
      setLocalSession(session);
      return { data: { user: session.user, session }, error: null };
    },

    async signOut() {
      setLocalSession(null);
      return { error: null };
    },

    async getSession() {
      const session = getLocalSession();
      return { data: { session }, error: null };
    },

    async getUser() {
      const session = getLocalSession();
      return { data: { user: session?.user ?? null }, error: null };
    },

    onAuthStateChange(callback: (event: string, session: any) => void) {
      listeners.push(callback);
      const current = getLocalSession();
      if (current) {
        setTimeout(() => callback("SIGNED_IN", current), 0);
      }
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              const idx = listeners.indexOf(callback);
              if (idx > -1) listeners.splice(idx, 1);
            }
          }
        }
      };
    }
  },
  functions: rawSupabase.functions,
  from: rawSupabase.from.bind(rawSupabase),
  storage: rawSupabase.storage,
};