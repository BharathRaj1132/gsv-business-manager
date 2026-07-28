import { supabase } from "./supabase";

// Get all customers
export async function getCustomers() {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("customer_name");

  if (error) throw error;

  return data;
}

// Add customer
export async function addCustomer(customer) {
  const { data, error } = await supabase
    .from("customers")
    .insert([customer])
    .select();

  if (error) throw error;

  return data;
}

// Update customer
export async function updateCustomer(id, customer) {
  const { data, error } = await supabase
    .from("customers")
    .update(customer)
    .eq("id", id)
    .select();

  if (error) throw error;

  return data;
}

// Delete customer
export async function deleteCustomer(id) {
  const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", id);

  if (error) throw error;
}