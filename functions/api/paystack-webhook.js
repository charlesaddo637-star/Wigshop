
async function createSignature(secret, body) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-512" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    body
  );

  return Array.from(new Uint8Array(signature))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

function safeCompare(a, b) {
  if (
    typeof a !== "string" ||
    typeof b !== "string" ||
    a.length !== 128 ||
    b.length !== 128
  ) return false;

  let difference = 0;

  for (let i = 0; i < 128; i++) {
    difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return difference === 0;
}

export async function onRequestPost({ request, env }) {
  try {
    if (!env.PAYSTACK_SECRET_KEY ||
        !env.VITE_SUPABASE_URL ||
        !env.SUPABASE_SECRET_KEY) {
      return new Response("Server configuration error", {
        status: 500
      });
    }

    // Read the original request body
    const rawBody = await request.arrayBuffer();

    // Verify Paystack's signature
    const receivedSignature =
      request.headers.get("x-paystack-signature");

    const expectedSignature = await createSignature(
      env.PAYSTACK_SECRET_KEY,
      rawBody
    );

    if (!safeCompare(receivedSignature, expectedSignature)) {
      return new Response("Invalid signature", {
        status: 401
      });
    }

    // Parse the verified event
    const event = JSON.parse(
      new TextDecoder().decode(rawBody)
    );

    // We only process successful payments
    if (event.event !== "charge.success") {
      return Response.json({ received: true });
    }

    const reference = event.data?.reference;

    if (!reference) {
      return new Response("Missing reference", {
        status: 400
      });
    }

    // Verify the transaction directly with Paystack
    const verificationResponse = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`
        }
      }
    );

    if (!verificationResponse.ok) {
      throw new Error("Paystack verification request failed.");
    }

    const verification = await verificationResponse.json();
    const transaction = verification.data;

    if (
      !verification.status ||
      transaction?.status !== "success" ||
      transaction.reference !== reference
    ) {
      return new Response("Payment not verified", {
        status: 400
      });
    }

    // Find the matching order
    const orderResponse = await fetch(
      `${env.VITE_SUPABASE_URL}/rest/v1/orders?payment_reference=eq.${encodeURIComponent(reference)}&select=id,amount,currency,payment_status,customer_email`,
      {
        headers: {
          apikey: env.SUPABASE_SECRET_KEY
        }
      }
    );

    if (!orderResponse.ok) {
      throw new Error("Could not retrieve order.");
    }

    const orders = await orderResponse.json();
    const order = orders[0];

    if (!order) {
      console.error("No order found for payment:", reference);
      return Response.json({ received: true });
    }

    // Check that the payment matches the order
    if (
  transaction.amount !== order.amount ||
  transaction.currency !== order.currency ||
  transaction.customer?.email?.toLowerCase() !== order.customer_email.toLowerCase()
) {
  console.error("Payment details mismatch:", reference);
  return Response.json({ received: true });
}

    // Avoid processing an already-paid order
    if (order.payment_status === "paid") {
      return Response.json({ received: true });
    }

    // Update the order only if it is still pending
    const updateResponse = await fetch(
      `${env.VITE_SUPABASE_URL}/rest/v1/orders?payment_reference=eq.${encodeURIComponent(reference)}&payment_status=eq.pending`,
      {
        method: "PATCH",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          "Prefer": "return=representation" 
        },
        body: JSON.stringify({
          payment_status: "paid"
        })
      }
    );

    if (!updateResponse.ok) {
      throw new Error("Could not update order.");
    }
    const updatedOrders = await updateResponse.json();

if (!updatedOrders.length) {
  throw new Error("Order was not updated.");
}

    return Response.json({
      received: true,
      payment_verified: true
    });

  } catch (error) {
    console.error("WEBHOOK ERROR:", error);

    return new Response("Webhook processing failed", {
      status: 500
    });
  }
}
