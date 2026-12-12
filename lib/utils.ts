import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatWeight(kg: number, unit: "kg" | "lbs" = "kg"): {
  whole: string;
  decimal: string;
  unit: string;
} {
  const value = unit === "lbs" ? kg * 2.20462 : kg;
  const fixed = value.toFixed(1);
  const [whole, decimal] = fixed.split(".");
  return { whole, decimal: `.${decimal}`, unit };
}
