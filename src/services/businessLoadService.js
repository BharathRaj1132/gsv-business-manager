import { supabase } from "./supabase";

// Get all loads
export async function getBusinessLoads() {
  const { data, error } = await supabase
    .from("business_loads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Add load
export async function addBusinessLoad(load) {
  const { data, error } = await supabase
    .from("business_loads")
    .insert([load])
    .select();

  if (error) throw error;

  return data;
}

// Generate next load code
export async function getNextLoadCode() {
  const year = new Date().getFullYear();

  const { data, error } = await supabase
    .from("business_loads")
    .select("load_code")
    .eq("load_year", year);

  if (error) throw error;

  const nextNumber = (data?.length || 0) + 1;

  return `BL-${year}-${String(nextNumber).padStart(3, "0")}`;
}