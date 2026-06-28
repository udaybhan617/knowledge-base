import { v4 as uuid } from "uuid";

export const generateId = (): string => uuid();

export const now = (): string => new Date().toISOString();

export const slugify = (value: string): string => {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};