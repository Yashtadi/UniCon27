import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — Combines clsx and tailwind-merge.
 *
 * Beginner explanation:
 * Allows us to cleanly write conditional classes like:
 * cn("p-4 text-cream", isActive && "bg-forest font-bold")
 * without conflicting classes overwriting each other unpredictably.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
