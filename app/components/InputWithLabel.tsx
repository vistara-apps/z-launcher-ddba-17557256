
"use client";

import { type ChangeEvent } from "react";

interface InputWithLabelProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  disabled?: boolean;
}

export function InputWithLabel({
  label,
  value,
  onChange,
  placeholder,
  multiline = false,
  rows = 4,
  disabled = false,
}: InputWithLabelProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          rows={rows}
          disabled={disabled}
          className="w-full input-field resize-none disabled:opacity-50 disabled:cursor-not-allowed"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full input-field disabled:opacity-50 disabled:cursor-not-allowed"
        />
      )}
    </div>
  );
}
