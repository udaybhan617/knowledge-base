import type { JSONContent } from "@tiptap/react";

export interface DocumentVersion {
  id: string;

  documentId: string;

  version: number;

  content: JSONContent;

  updatedBy: string;

  updatedAt: string;
}