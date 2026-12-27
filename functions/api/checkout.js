
export async function onRequestPost({ request, env }) {
  try {
    const {
      product_id,
      customer_name,
      customer_email,
      customer_phone,
      quantity
    } = await request.json();

    // Validate customer details
    if (
      !product_id ||
      !customer_name?.trim() ||
      !customer_email?.trim() ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 20
    ) {
      return Response.json({
        success: false,
        message: "Invalid checkout details."
      }, { status: 400 });
    }

    // Retrieve the real product price from Supabase
    const productResponse = await fetch(
      `${env.VITE_SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(product_id)}&is_available=eq.true&select=id,name,price,currency`,
      {
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`
        }
      }
    );

    if (!productResponse.ok) {
      throw new Error("Could not retrieve product.");
    }

    const products = await productResponse.json();
    const product = products[0];

    if (!product) {
      return Response.json({
        success: false,
        message: "Product not found or unavailable."
      }, { status: 404 });
    }

    const amount = product.price * quantity;

    // Create a unique payment reference
    const reference = crypto.randomUUID();

    // Save pending order in Supabase
    const orderResponse = await fetch(
      `${env.VITE_SUPABASE_URL}/rest/v1/orders`,
      {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          customer_name,
          customer_email,
          customer_phone: customer_phone || null,
          product_name: product.name,
          quantity,
          amount,
          currency: product.currency,
          payment_reference: reference,
          payment_status: "pending"
        })
      }
    );

    if (!orderResponse.ok) {
      throw new Error("Could not save order.");
    }

    // Initialize Paystack payment
    const paymentResponse = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
        },
        body: JSON.stringify({
          email: customer_email,
          amount,
          currency: product.currency,
          reference,
          callback_url: `${new URL(request.url).origin}/payment-success`
        })
      }
    );

    const payment = await paymentResponse.json();

    if (!paymentResponse.ok || !payment.status) {
  console.error("PAYSTACK ERROR:", payment);

  throw new Error(
    `Paystack error (${paymentResponse.status}): ${
      payment.message || "Unknown payment error"
    }`
  );
}

    return Response.json({
      success: true,
      authorization_url: payment.data.authorization_url,
      reference
    });

  } catch (error) {
  console.error("CHECKOUT ERROR:", error);

  return Response.json({
    success: false,
    message: "Checkout could not be completed.",
    debug: error.message
  }, { status: 500 });
}
}