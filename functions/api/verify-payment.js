
export async function onRequestGet({ request, env }) {
  try {
    const url = new URL(request.url);
    const reference = url.searchParams.get("reference");

    if (!reference) {
      return Response.json({
        success: false,
        message: "Payment reference is missing."
      }, { status: 400 });
    }

    const supabaseUrl = env.VITE_SUPABASE_URL.replace(/\/$/, "");

    const response = await fetch(
      `${supabaseUrl}/rest/v1/orders?payment_reference=eq.${encodeURIComponent(reference)}&select=payment_status,amount,currency`,
      {
        headers: {
          apikey: env.SUPABASE_SECRET_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error("Could not check payment status.");
    }

    const orders = await response.json();

    if (!orders.length) {
      return Response.json({
        success: false,
        message: "Order not found."
      }, { status: 404 });
    }

    return Response.json({
      success: true,
      payment_status: orders[0].payment_status,
      amount: orders[0].amount,
      currency: orders[0].currency
    });

  } catch (error) {
    console.error("PAYMENT VERIFICATION ERROR:", error);

    return Response.json({
      success: false,
      message: "Could not verify payment."
    }, { status: 500 });
  }
}
