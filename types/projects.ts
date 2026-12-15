import type { Tables, TablesInsert, TablesUpdate } from "./database.types";

// Database types
export type Project = Tables<"projects">;
export type NewProject = TablesInsert<"projects">;
export type ProjectUpdate = TablesUpdate<"projects">;

// Application types
export type ProjectStatus =
  "planning" | "in_progress" | "on_hold" | "completed" | "cancelled";

export type ProjectWithClient = Project & {
  client: Pick<Tables<"clients">, "name"> | null;
};

export type ProjectView = "board" | "list";
