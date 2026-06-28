import type { JSONContent } from "@tiptap/react";
import type { BaseEntity, DocumentStatus } from "./common";

export interface Document extends BaseEntity {
  title: string;

  slug: string;

  summary: string;

  folderId: string;

  tags: string[];

  content: JSONContent;

  status: DocumentStatus;

  latestVersion: number;

  createdBy: string;

  publishedAt?: string;
}

export type RichTextDocument = JSONContent;