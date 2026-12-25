"use client";
import React, { useEffect, useState } from "react";

interface Props {
  value: number; // centavos
  onChange: (cents: number) => void;
  placeholder?: string;
  className?: string;
}

function formatBRL(cents: number): string {
  const v = (cents / 100).toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `R$ ${v}`;
}

export default function CurrencyInput({ value, onChange, placeholder = "R$ 0,00", className }: Props) {
  const [display, setDisplay] = useState(formatBRL(value || 0));

  useEffect(() => {
    setDisplay(formatBRL(value || 0));
  }, [value]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "");
    const cents = digits ? parseInt(digits, 10) : 0;
    const safe = Math.min(cents, 9999999999);
    onChange(safe);
    setDisplay(formatBRL(safe));
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      value={display}
      onChange={handleChange}
      placeholder={placeholder}
      className={className ?? "w-full bg-neutral-900 border border-neutral-700 rounded px-3 py-2 text-white"}
    />
  );
}
