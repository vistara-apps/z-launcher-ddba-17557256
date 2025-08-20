
"use client";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  message?: string;
}

export function LoadingSpinner({ size = "md", message }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <div className="flex flex-col items-center space-y-3">
      <div
        className={`${sizeClasses[size]} border-2 border-border border-t-primary rounded-full animate-spin`}
      />
      {message && (
        <p className="text-muted text-sm text-center">{message}</p>
      )}
    </div>
  );
}
