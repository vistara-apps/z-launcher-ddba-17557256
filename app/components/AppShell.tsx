
"use client";

import { type ReactNode } from "react";
import { WalletConnectionIndicator } from "./WalletConnectionIndicator";

interface AppShellProps {
  children: ReactNode;
  title?: string;
}

export function AppShell({ children, title = "Z Launcher" }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-xl mx-auto px-4 py-6">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-display text-primary">{title}</h1>
            <p className="text-muted text-sm mt-1">
              Build and launch Base Mini Apps with AI
            </p>
          </div>
          <WalletConnectionIndicator />
        </header>
        
        <main className="space-y-6">
          {children}
        </main>
        
        <footer className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-muted text-sm">
            Powered by Base & OnchainKit
          </p>
        </footer>
      </div>
    </div>
  );
}
