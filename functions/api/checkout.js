
export async function onRequestPost({ request, env }) {
  try {
    const {
      items,
      customer_name,
      customer_email,
      customer_phone,
      payment_method
    } = await request.json();

    // Validate customer details and cart
    if (
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > 20 ||
      !customer_name?.trim() ||
      !customer_email?.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer_email) ||
      !["mobile-money", "card"].includes(payment_method)
    ) {
      return Response.json({
        success: false,
        message: "Invalid checkout details."
      }, { status: 400 });
    }

    // Validate each product ID and quantity
    const seenIds = new Set();

    for (const item of items) {
      if (
        typeof item.product_id !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(item.product_id) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 20 ||
        seenIds.has(item.product_id)
      ) {
        return Response.json({
          success: false,
          message: "Invalid cart items."
        }, { status: 400 });
      }

      seenIds.add(item.product_id);
    }

    const totalQuantity = items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    if (totalQuantity > 100) {
      return Response.json({
        success: false,
        message: "Your cart contains too many items."
      }, { status: 400 });
    }

    // Retrieve real product prices from Supabase
    const supabaseUrl = env.VITE_SUPABASE_URL.replace(/\/$/, "");

    const productQuery = new URLSearchParams({
      select: "id,name,price,currency",
      is_available: "eq.true",
      id: `in.(${items.map(item => item.product_id).join(",")})`
    });

    const productResponse = await fetch(
      `${supabaseUrl}/rest/v1/products?${productQuery}`,
      {
        headers: {
          apikey: env.SUPABASE_SECRET_KEY
        }
      }
    );

    if (!productResponse.ok) {
      throw new Error("Could not retrieve products.");
    }

    const products = await productResponse.json();

    // Reject missing or unavailable products
    if (products.length !== items.length) {
      return Response.json({
        success: false,
        message: "One or more products are unavailable."
      }, { status: 400 });
    }

    const productMap = new Map(
      products.map(product => [product.id, product])
    );

    const orderItems = items.map(item => {
      const product = productMap.get(item.product_id);

      if (
        !product ||
        !Number.isSafeInteger(product.price) ||
        product.price <= 0
      ) {
        throw new Error("Invalid product price.");
      }

      return {
        product_id: product.id,
        product_name: product.name,
        quantity: item.quantity,
        unit_price: product.price,
        line_total: product.price * item.quantity
      };
    });

    // All products in one order must use the same currency
    const currency = products[0].currency;

    if (
      !currency ||
      !products.every(product => product.currency === currency)
    ) {
      return Response.json({
        success: false,
        message: "Products must use the same currency."
      }, { status: 400 });
    }

    const amount = orderItems.reduce(
      (sum, item) => sum + item.line_total,
      0
    );

    if (!Number.isSafeInteger(amount)) {
      throw new Error("Invalid order total.");
    }

    // Create a unique payment reference
    const reference = crypto.randomUUID();

    // Save the complete pending order
    const orderResponse = await fetch(
      `${supabaseUrl}/rest/v1/orders`,
      {
        method: "POST",
        headers: {
          apikey: env.SUPABASE_SECRET_KEY,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          customer_name: customer_name.trim(),
          customer_email: customer_email.trim(),
          customer_phone: customer_phone?.trim() || null,
          product_name: orderItems
            .map(item => item.product_name)
            .join(", "),
          quantity: totalQuantity,
          items: orderItems,
          amount,
          currency,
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
          Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: customer_email.trim(),
          amount,
          currency,
          reference,
          channels: payment_method === "card"
            ? ["card"]
            : ["mobile_money"],
          callback_url: `${new URL(request.url).origin}/payment-success`
        })
      }
    );

    const payment = await paymentResponse.json();

    if (!paymentResponse.ok || !payment.status) {
      console.error("PAYSTACK ERROR:", payment);
      throw new Error("Could not initialize payment.");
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
      message: "Checkout could not be completed."
    }, { status: 500 });
  }
}
