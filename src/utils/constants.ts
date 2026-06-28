export const STORAGE_KEYS = {
  USERS: "kb_users",
  CURRENT_USER: "kb_current_user",
  FOLDERS: "kb_folders",
  DOCUMENTS: "kb_documents",
  DOCUMENT_VERSIONS: "kb_document_versions",
} as const;

export const USER_ROLES = {
  ADMIN: "ADMIN",
  VIEWER: "VIEWER",
} as const;

export const DOCUMENT_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
} as const;