
"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { InputWithLabel } from "./InputWithLabel";

interface FarcasterCastComposerProps {
  appName: string;
  appUrl?: string;
  onCast: (content: string) => void;
  isLoading?: boolean;
}

export function FarcasterCastComposer({
  appName,
  appUrl,
  onCast,
  isLoading = false,
}: FarcasterCastComposerProps) {
  const [castContent, setCastContent] = useState(
    `🚀 Just launched "${appName}" on Base using Z Launcher! ${appUrl ? `\n\nCheck it out: ${appUrl}` : ""}\n\n#Base #MiniApps #ZLauncher`
  );

  const handleCast = () => {
    onCast(castContent);
  };

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Share2 size={20} className="text-primary" />
        <h3 className="text-heading">Share on Farcaster</h3>
      </div>
      
      <div className="space-y-4">
        <InputWithLabel
          label="Cast Content"
          value={castContent}
          onChange={setCastContent}
          multiline
          rows={4}
          placeholder="Share your new app with the community..."
          disabled={isLoading}
        />
        
        <button
          onClick={handleCast}
          disabled={isLoading || !castContent.trim()}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Posting..." : "Post to Farcaster"}
        </button>
      </div>
    </div>
  );
}
