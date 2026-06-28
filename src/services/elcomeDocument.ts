import type { JSONContent } from "@tiptap/react";

export const welcomeDocument: JSONContent = {
  type: "doc",
  content: [
    {
      type: "heading",
      attrs: {
        level: 1,
      },
      content: [
        {
          type: "text",
          text: "Welcome to Knowledge Base",
        },
      ],
    },
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          text: "This is your first document.",
        },
      ],
    },
  ],
};