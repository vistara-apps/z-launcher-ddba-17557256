
"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
} from "@coinbase/onchainkit/minikit";
import { useEffect, useMemo, useState, useCallback } from "react";
import { AppShell } from "./components/AppShell";
import { AppGenerator } from "./components/AppGenerator";
import { Plus, Check } from "lucide-react";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="flex items-center space-x-1 btn-outline"
        >
          <Plus size={16} />
          <span>Save Frame</span>
        </button>
      );
    }

    if (frameAdded) {
      return (
        <div className="flex items-center space-x-1 text-sm font-medium text-primary animate-fade-in">
          <Check size={16} />
          <span>Saved</span>
        </div>
      );
    }

    return null;
  }, [context, frameAdded, handleAddFrame]);

  return (
    <AppShell>
      {saveFrameButton && (
        <div className="flex justify-end mb-6">
          {saveFrameButton}
        </div>
      )}
      
      <AppGenerator />
      
      <div className="mt-8 pt-6 border-t border-border text-center">
        <button
          onClick={() => openUrl("https://base.org/builders/minikit")}
          className="text-muted text-sm hover:text-text transition-colors"
        >
          Learn more about Base MiniKit
        </button>
      </div>
    </AppShell>
  );
}
