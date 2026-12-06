import React from "react";
import { ClerkProvider } from "@clerk/clerk-react";
import { credNovaClerkAppearance } from "./lib/credNovaClerkAppearance";

interface ClerkWithRouterProps {
  children: React.ReactNode;
  publishableKey: string;
}

export function ClerkWithRouter({ children, publishableKey }: ClerkWithRouterProps) {
  return (
    <ClerkProvider
      publishableKey={publishableKey}
      appearance={credNovaClerkAppearance}
      signInFallbackRedirectUrl="/redirector"
      signUpFallbackRedirectUrl="/redirector"
      afterSignOutUrl="/"
    >
      {children}
    </ClerkProvider>
  );
}
