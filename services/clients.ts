import { ClientUpdate, GetClientsParams, NewClient } from "@/types/clients";
import { supabase } from "@/lib/supabase/client";

// Get all clients with pagination and filters
export async function getClients({
  page,
  pageSize,
  search,
  status,
}: GetClientsParams) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase.from("clients").select("*", { count: "exact" });

  // Search by name, company or email
  if (search?.trim()) {
    const searchTerm = search.trim();

    query = query.or(
      `name.ilike.%${searchTerm}%,company.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%`,
    );
  }

  // Filter by status
  if (status !== "all") {
    query = query.eq("status", status);
  }

  const {
    data: clients,
    count,
    error,
  } = await query.range(from, to).order("created_at", { ascending: false });

  if (error) throw error;

  return {
    clients,
    totalCount: count ?? 0,
    totalPages: Math.ceil((count ?? 0) / pageSize),
  };
}

// Get client statistics
export async function getClientStats() {
  // Get the beginning of the current month
  const now = new Date();
  const startOfMonth = new Date(
    now.getFullYear(),
    now.getMonth(),
    1,
  ).toISOString();

  // Execute all four queries concurrently
  const [total, active, newThisMonth, inactive] = await Promise.all([
    // Total clients
    supabase.from("clients").select("id", { count: "exact", head: true }),

    // Active clients
    supabase
      .from("clients")
      .select("id", { count: "exact", head: true })
      .eq("status", "active"),

    // New clients this month
    supabase
      .from("clients")
      .select("id", { count: "exact", head: true })
      .gte("created_at", startOfMonth),

    // Inactive clients
    supabase
      .from("clients")
      .select("id", { count: "exact", head: true })
      .eq("status", "inactive"),
  ]);

  // Handle errors
  if (total.error) throw total.error;
  if (active.error) throw active.error;
  if (newThisMonth.error) throw newThisMonth.error;
  if (inactive.error) throw inactive.error;

  return {
    totalClients: total.count ?? 0,
    activeClients: active.count ?? 0,
    newThisMonth: newThisMonth.count ?? 0,
    inactiveClients: inactive.count ?? 0,
  };
}

// Add new client
export async function addNewClient(data: NewClient) {
  const { data: client, error } = await supabase
    .from("clients")
    .insert([data])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return client;
}

// Update client
export async function updateClient({
  clientId,
  data,
}: {
  clientId: string;
  data: ClientUpdate;
}) {
  const { data: client, error } = await supabase
    .from("clients")
    .update(data)
    .eq("id", clientId)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return client;
}

// Delete client
export async function deleteClient(clientId: string) {
  const { error } = await supabase.from("clients").delete().eq("id", clientId);

  return error;
}
