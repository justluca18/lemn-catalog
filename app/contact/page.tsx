import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-12">
      <div>
        <p className="spec-tag mb-4">Contact</p>
        <h1 className="font-display text-4xl text-espresso mb-6">Hai să vorbim.</h1>
        <p className="text-espresso/70 mb-8">
          Ai o comandă mare, o întrebare despre un produs, sau vrei o ofertă personalizată? Scrie-ne sau
          sună-ne direct.
        </p>

        <div className="space-y-4 text-espresso/80">
          <p><strong>Telefon:</strong> [numărul tău de telefon]</p>
          <p><strong>Email:</strong> [emailul tău]</p>
          <p><strong>Adresă depozit:</strong> [adresa completă]</p>
          <p><strong>Program:</strong> Luni – Vineri, [orele], Sâmbătă [orele]</p>
        </div>
      </div>

      <div>
        <ContactForm />
      </div>
    </div>
  );
}
