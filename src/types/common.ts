export type UserRole = "ADMIN" | "VIEWER";

export type DocumentStatus = "DRAFT" | "PUBLISHED";

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}