import { type ClassValue, clsx } from "clsx";

// Lightweight clsx implementation (no external dep needed)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Clamp a value
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// Lerp
export function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t;
}

// Map range
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
