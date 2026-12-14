import { Database } from "@/types/database.types";

export type Client = Database["public"]["Tables"]["clients"]["Row"];

export type NewClient = Database["public"]["Tables"]["clients"]["Insert"];

export type ClientUpdate = Database["public"]["Tables"]["clients"]["Update"];

export type ClientStatus = "lead" | "active" | "inactive";

export type ClientStatusFilter = "all" | ClientStatus;

export interface GetClientsParams {
  page: number;
  pageSize: number;
  search: string;
  status: ClientStatusFilter;
}
