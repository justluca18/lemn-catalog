import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { SHIPPING_FEE_CENTS } from "@/lib/shipping";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { items, customer, shippingMethod } = body as {
    items: { productId: string; quantity: number }[];
    customer: { name: string; email: string; phone: string; address: string };
    shippingMethod: "pickup" | "delivery";
  };

  if (!items || items.length === 0) {
    return NextResponse.json({ error: "Coșul este gol." }, { status: 400 });
  }

  // Luam preturile REALE din baza de date, nu le luam de la client (ca nimeni sa nu poata falsifica preturi)
  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i) => i.productId) } },
  });

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      return NextResponse.json({ error: "Un produs din coș nu mai există." }, { status: 400 });
    }
    if (item.quantity > product.stock) {
      return NextResponse.json(
        { error: `Nu mai avem stoc suficient la "${product.name}" (disponibil: ${product.stock}).` },
        { status: 400 }
      );
    }
  }

  const orderItemsData = items.map((item) => {
    const product = products.find((p) => p.id === item.productId)!;
    return {
      productId: product.id,
      quantity: item.quantity,
      priceCents: product.offerPriceCents ?? product.priceCents,
      name: product.name,
      unit: product.unit,
    };
  });

  const shippingFeeCents = shippingMethod === "delivery" ? SHIPPING_FEE_CENTS : 0;
  const totalCents = orderItemsData.reduce((sum, i) => sum + i.priceCents * i.quantity, 0) + shippingFeeCents;

  const order = await prisma.order.create({
    data: {
      customerName: customer.name,
      customerEmail: customer.email,
      customerPhone: customer.phone,
      shippingAddress: customer.address,
      shippingMethod: shippingMethod === "delivery" ? "delivery" : "pickup",
      shippingFeeCents,
      totalCents,
      status: "pending",
      items: {
        create: orderItemsData.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          priceCents: i.priceCents,
        })),
      },
    },
  });

  const origin = req.nextUrl.origin;

  const lineItems = orderItemsData.map((i) => ({
    price_data: {
      currency: "ron",
      unit_amount: i.priceCents,
      product_data: { name: `${i.name} (${i.unit})` },
    },
    quantity: i.quantity,
  }));

  if (shippingFeeCents > 0) {
    lineItems.push({
      price_data: {
        currency: "ron",
        unit_amount: shippingFeeCents,
        product_data: { name: "Transport" },
      },
      quantity: 1,
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: customer.email,
    line_items: lineItems,
    success_url: `${origin}/comanda-confirmata?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cos`,
    metadata: { orderId: order.id },
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { stripeSessionId: session.id },
  });

  return NextResponse.json({ url: session.url });
}
