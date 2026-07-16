import { Resend } from "resend";
import { formatPrice } from "./format";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Cat timp nu ai un domeniu propriu verificat pe Resend, foloseste adresa lor de test.
// Cand esti gata de lansare, iti verifici domeniul pe resend.com si pui aici adresa ta reala (ex: comenzi@depozitlemn.ro)
const FROM_EMAIL = process.env.EMAIL_FROM || "DepozitLemn <onboarding@resend.dev>";
const SHOP_EMAIL = process.env.SHOP_NOTIFICATION_EMAIL;

type OrderForEmail = {
  id: string;
  orderNumber: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string | null;
  shippingAddress: string;
  shippingMethod: string;
  shippingFeeCents: number;
  totalCents: number;
  items: { quantity: number; priceCents: number; product: { name: string; unit: string } }[];
};

function itemsListHtml(order: OrderForEmail) {
  return order.items
    .map(
      (i) =>
        `<tr><td style="padding:4px 8px 4px 0;">${i.product.name} × ${i.quantity} ${i.product.unit}</td><td style="padding:4px 0;text-align:right;">${formatPrice(i.priceCents * i.quantity)}</td></tr>`
    )
    .join("");
}

export async function sendOrderConfirmationEmail(order: OrderForEmail) {
  if (!resend) {
    console.log("[email] RESEND_API_KEY nu e configurat - nu trimit email de confirmare.");
    return;
  }

  const shippingLine =
    order.shippingMethod === "delivery"
      ? `<tr><td style="padding:4px 8px 4px 0;">Transport</td><td style="padding:4px 0;text-align:right;">${formatPrice(order.shippingFeeCents)}</td></tr>`
      : `<tr><td style="padding:4px 8px 4px 0;">Ridicare personală</td><td style="padding:4px 0;text-align:right;">Gratuit</td></tr>`;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: order.customerEmail,
      subject: `Comanda ta #${order.orderNumber} a fost confirmată`,
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
          <h2>Mulțumim, ${order.customerName}!</h2>
          <p>Am primit plata pentru comanda ta. Revenim curând cu detalii despre livrare/ridicare.</p>
          <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
            ${itemsListHtml(order)}
            ${shippingLine}
            <tr style="font-weight:bold; border-top: 1px solid #ccc;">
              <td style="padding:8px 8px 0 0;">Total</td>
              <td style="padding:8px 0 0;text-align:right;">${formatPrice(order.totalCents)}</td>
            </tr>
          </table>
          <p style="color:#666; font-size: 14px;">Adresă: ${order.shippingAddress}<br/>Telefon: ${order.customerPhone ?? "-"}</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("[email] Eroare la trimiterea confirmarii catre client:", err);
  }
}

export async function sendNewOrderNotification(order: OrderForEmail) {
  if (!resend || !SHOP_EMAIL) {
    console.log("[email] RESEND_API_KEY sau SHOP_NOTIFICATION_EMAIL lipsesc - nu trimit notificare catre magazin.");
    return;
  }

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: SHOP_EMAIL,
      subject: `Comandă nouă #${order.orderNumber} - ${formatPrice(order.totalCents)}`,
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
          <h2>Comandă nouă</h2>
          <p><strong>${order.customerName}</strong> (${order.customerEmail}, ${order.customerPhone ?? "fără telefon"})</p>
          <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
            ${itemsListHtml(order)}
          </table>
          <p><strong>Metodă:</strong> ${order.shippingMethod === "delivery" ? "Livrare" : "Ridicare personală"}</p>
          <p><strong>Adresă:</strong> ${order.shippingAddress}</p>
          <p><strong>Total:</strong> ${formatPrice(order.totalCents)}</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("[email] Eroare la trimiterea notificarii catre magazin:", err);
  }
}

export async function sendContactMessage({ name, email, message }: { name: string; email: string; message: string }) {
  if (!resend || !SHOP_EMAIL) {
    console.log("[email] RESEND_API_KEY sau SHOP_NOTIFICATION_EMAIL lipsesc - nu trimit mesajul de contact.");
    return false;
  }
  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: SHOP_EMAIL,
      replyTo: email,
      subject: `Mesaj de contact de la ${name}`,
      html: `<p><strong>${name}</strong> (${email}) a scris:</p><p>${message.replace(/\n/g, "<br/>")}</p>`,
    });
    return true;
  } catch (err) {
    console.error("[email] Eroare la trimiterea mesajului de contact:", err);
    return false;
  }
}
