import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// This endpoint defines the integration seam. Checkout/payment validation belongs here
// before persisting an order or notifying n8n.
export async function POST(request: Request) {
  const order = await request.json();
  if (!Array.isArray(order.items) || order.items.length === 0) return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  const supabase = createSupabaseServerClient();
  // Replace with validated inserts once Supabase migrations and an order schema exist.
  if (supabase) await supabase.from("orders").insert({ status: "pending", payload: order });
  // Keep the n8n workflow opt-in and server-only. No webhook is contacted unless configured.
  if (process.env.N8N_ORDER_WEBHOOK_URL) await fetch(process.env.N8N_ORDER_WEBHOOK_URL, { method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify({ event:"order.created", order }) });
  return NextResponse.json({ ok: true }, { status: 201 });
}
