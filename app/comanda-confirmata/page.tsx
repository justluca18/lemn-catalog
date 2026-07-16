import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import ClearCartOnLoad from "@/components/ClearCartOnLoad";
import { sendOrderConfirmationEmail, sendNewOrderNotification } from "@/lib/email";

export default async function OrderConfirmedPage({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  const sessionId = searchParams.session_id;

  if (!sessionId) {
    return <ErrorState message="Nu am găsit comanda ta." />;
  }

  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const orderId = session.metadata?.orderId;

  if (!orderId || session.payment_status !== "paid") {
    return <ErrorState message="Plata nu a fost confirmată încă." />;
  }

  // Marcam comanda ca platita in baza noastra de date (doar daca nu era deja marcata, ca sa nu scadem stocul de doua ori)
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { product: true } } },
  });

  if (order && order.status === "pending") {
    await prisma.$transaction([
      prisma.order.update({ where: { id: orderId }, data: { status: "paid" } }),
      ...order.items.map((item) =>
        prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        })
      ),
    ]);

    // Email-urile nu blocheaza afisarea paginii daca esueaza - clientul tot isi vede comanda confirmata
    await Promise.all([sendOrderConfirmationEmail(order), sendNewOrderNotification(order)]);
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <ClearCartOnLoad />
      <p className="spec-tag mb-4">Comandă confirmată</p>
      <h1 className="font-display text-3xl text-espresso mb-4">Mulțumim, {order?.customerName}!</h1>
      <p className="text-espresso/70 mb-8">
        Am primit plata ta de {order && formatPrice(order.totalCents)} și vom reveni cu detalii
        despre livrare pe email, la {order?.customerEmail}.
      </p>
      <Link href="/" className="text-moss underline">Înapoi la catalog</Link>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-rust mb-4">{message}</p>
      <Link href="/" className="text-moss underline">Înapoi la catalog</Link>
    </div>
  );
}
