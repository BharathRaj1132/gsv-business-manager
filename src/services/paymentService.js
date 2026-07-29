import { supabase } from "./supabase";

/* Get all payments for one customer in a Business Load */

export async function getPayments(customerLoadId) {

  const { data, error } = await supabase

    .from("payments")

    .select("*")

    .eq("business_load_customer_id", customerLoadId)

    .order("payment_date", { ascending: false });

  if (error) throw error;

  return data;
}

/* Add Payment */

export async function addPayment(payment) {
  const { data, error } = await supabase
    .from("payments")
    .insert([payment])
    .select();

  console.log("PAYMENT DATA:", data);
    console.log("PAYMENT ERROR:", error);

  if (error) throw error;

  return data;
}

// Delete Payment
export async function deletePayment(id) {
  const { error } = await supabase
    .from("payments")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

// Update Payment
export async function updatePayment(id, payment) {
  const { data, error } = await supabase
    .from("payments")
    .update(payment)
    .eq("id", id)
    .select();

  if (error) throw error;

  return data;
}