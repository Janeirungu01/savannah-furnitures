import type { Category, CategoryId } from "../types";

export const CATEGORIES: Category[] = [
  { id: "sofas", label: "Sofas", swatch: "#6B4226" },
  { id: "beds", label: "Beds", swatch: "#C9A876" },
  { id: "dining", label: "Dining", swatch: "#8B8478" },
  { id: "office", label: "Office", swatch: "#2E2A26" },
  { id: "storage", label: "Storage", swatch: "#B08D57" },
];

export const categoryMap: Record<CategoryId, Category> = CATEGORIES.reduce(
  (acc, cat) => ({ ...acc, [cat.id]: cat }),
  {} as Record<CategoryId, Category>
);
