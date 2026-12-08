import { useAuth, useUser } from "@clerk/clerk-react";

// With no Clerk key (e.g. the public GitHub Pages build), the app runs as a local guest demo.
export const DEMO_MODE = !import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

// DEMO_MODE never changes at runtime, so these hooks are always called in the same order.
export function useAuthSafe() {
  if (DEMO_MODE) return { isLoaded: true, isSignedIn: true, signOut: async () => {} };
  return useAuth();
}

export function useUserSafe() {
  if (DEMO_MODE) return { user: null };
  return useUser();
}