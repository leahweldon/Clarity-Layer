import { ClerkProvider } from "@clerk/clerk-react";
import AppRouter from "@/app/router";
import { AppProvider } from "@/shared/state/AppContext";
import { DEMO_MODE } from "@/features/auth/demo";

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function App() {
  const app = (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );

  if (DEMO_MODE) return app;

  return <ClerkProvider publishableKey={clerkPubKey}>{app}</ClerkProvider>;
}