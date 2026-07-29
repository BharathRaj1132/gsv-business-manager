import { supabase } from "./supabase";

/* ===========================================
   Get customers for one Business Load
=========================================== */

export async function getBusinessLoadCustomers(loadId) {
  const { data, error } = await supabase
    .from("business_load_customers")
    .select(
      `
      *,
      customers(
        id,
        customer_name,
        phone,
        gst_number
      )
    `
    )
    .eq("business_load_id", loadId)
    .order("created_at", { ascending: true });

  if (error) throw error;

  // Calculate payment summary for every customer
  const customersWithSummary = await Promise.all(
    data.map(async (customer) => {
      const { data: payments, error: paymentError } = await supabase
        .from("payments")
        .select("amount")
        .eq("business_load_customer_id", customer.id);

      if (paymentError) throw paymentError;

      const collected = payments.reduce(
        (sum, payment) => sum + Number(payment.amount),
        0
      );

      const totalSale = Number(customer.total_amount);

      return {
        ...customer,
        collected,
        pending: totalSale - collected,
      };
    })
  );

  return customersWithSummary;
}

/* ===========================================
   Add customer to Business Load
=========================================== */

export async function addCustomerToLoad(customer) {
  const { data, error } = await supabase
    .from("business_load_customers")
    .insert([customer])
    .select();

  if (error) throw error;

  return data;
}

/* ===========================================
   Ledger Summary
=========================================== */

export async function getCustomerLedgerSummary(customerLoadId) {
  const { data: customer, error: customerError } = await supabase
    .from("business_load_customers")
    .select(
      `
      *,
      customers(
        customer_name,
        phone
      )
    `
    )
    .eq("id", customerLoadId)
    .single();

  if (customerError) throw customerError;

  const { data: payments, error: paymentError } = await supabase
    .from("payments")
    .select("amount")
    .eq("business_load_customer_id", customerLoadId);

  if (paymentError) throw paymentError;

  const collected = payments.reduce(
    (sum, payment) => sum + Number(payment.amount),
    0
  );

  const totalSale = Number(customer.total_amount);

  return {
    customer,
    totalSale,
    collected,
    pending: totalSale - collected,
  };
}

/* ===========================================
   Remove Customer from Business Load
=========================================== */

export async function deleteCustomerFromLoad(id) {
  const { error } = await supabase
    .from("business_load_customers")
    .delete()
    .eq("id", id);

  if (error) throw error;
}