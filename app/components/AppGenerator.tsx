
"use client";

import { useState } from "react";
import { Wand2, Rocket, Code } from "lucide-react";
import { InputWithLabel } from "./InputWithLabel";
import { CodeBlock } from "./CodeBlock";
import { LoadingSpinner } from "./LoadingSpinner";
import { FarcasterCastComposer } from "./FarcasterCastComposer";

interface GeneratedApp {
  name: string;
  code: string;
  description: string;
}

export function AppGenerator() {
  const [appIdea, setAppIdea] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [generatedApp, setGeneratedApp] = useState<GeneratedApp | null>(null);
  const [deployedUrl, setDeployedUrl] = useState<string | null>(null);
  const [showSocialShare, setShowSocialShare] = useState(false);

  const handleGenerate = async () => {
    if (!appIdea.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea: appIdea }),
      });

      if (!response.ok) throw new Error("Generation failed");

      const data = await response.json();
      setGeneratedApp(data);
    } catch (error) {
      console.error("Generation error:", error);
      alert("Failed to generate app. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeploy = async () => {
    if (!generatedApp) return;

    setIsDeploying(true);
    try {
      const response = await fetch("/api/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: generatedApp.name,
          code: generatedApp.code,
        }),
      });

      if (!response.ok) throw new Error("Deployment failed");

      const data = await response.json();
      setDeployedUrl(data.url);
      setShowSocialShare(true);
    } catch (error) {
      console.error("Deployment error:", error);
      alert("Failed to deploy app. Please try again.");
    } finally {
      setIsDeploying(false);
    }
  };

  const handleFarcasterCast = async (content: string) => {
    try {
      const response = await fetch("/api/cast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Cast failed");

      alert("Successfully posted to Farcaster!");
      setShowSocialShare(false);
    } catch (error) {
      console.error("Cast error:", error);
      alert("Failed to post to Farcaster. Please try again.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Wand2 size={20} className="text-primary" />
          <h2 className="text-heading">Describe Your App Idea</h2>
        </div>
        
        <div className="space-y-4">
          <InputWithLabel
            label="What kind of Base Mini App do you want to build?"
            value={appIdea}
            onChange={setAppIdea}
            placeholder="e.g., A simple NFT viewer for my collection, A tip calculator for restaurants, A mood tracker with daily prompts..."
            multiline
            rows={3}
            disabled={isGenerating}
          />
          
          <button
            onClick={handleGenerate}
            disabled={!appIdea.trim() || isGenerating}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <div className="flex items-center justify-center space-x-2">
                <LoadingSpinner size="sm" />
                <span>Generating...</span>
              </div>
            ) : (
              <>Generate App ($0.10)</>
            )}
          </button>
        </div>
      </div>

      {/* Generated App Preview */}
      {generatedApp && (
        <div className="space-y-6 animate-fade-in">
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Code size={20} className="text-accent" />
              <h3 className="text-heading">{generatedApp.name}</h3>
            </div>
            <p className="text-body text-muted mb-4">{generatedApp.description}</p>
            
            {!deployedUrl && (
              <button
                onClick={handleDeploy}
                disabled={isDeploying}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeploying ? (
                  <div className="flex items-center justify-center space-x-2">
                    <LoadingSpinner size="sm" />
                    <span>Deploying...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <Rocket size={16} />
                    <span>Deploy App ($0.50)</span>
                  </div>
                )}
              </button>
            )}
            
            {deployedUrl && (
              <div className="bg-bg p-4 rounded-md">
                <p className="text-sm font-medium text-text mb-2">🎉 App Deployed Successfully!</p>
                <a
                  href={deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm"
                >
                  {deployedUrl}
                </a>
              </div>
            )}
          </div>

          <CodeBlock code={generatedApp.code} />

          {showSocialShare && deployedUrl && (
            <FarcasterCastComposer
              appName={generatedApp.name}
              appUrl={deployedUrl}
              onCast={handleFarcasterCast}
            />
          )}
        </div>
      )}

      {/* Loading States */}
      {isGenerating && (
        <div className="card text-center">
          <LoadingSpinner size="lg" message="AI is crafting your Base Mini App..." />
        </div>
      )}
    </div>
  );
}
