import type { BaseEntity } from "./common";

export interface Folder extends BaseEntity {
  name: string;
  parentId: string | null;
  order: number;
  createdBy: string;
}