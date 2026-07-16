export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <p className="spec-tag mb-4">Despre noi</p>
      <h1 className="font-display text-4xl text-espresso mb-6">
        Lemn ales cu grijă, de la depozit direct la tine.
      </h1>

      <p className="text-espresso/80 leading-relaxed mb-4 text-lg">
        [Numele Firmei] este un depozit de cherestea și materiale din lemn, cu experiență de peste [X] ani în
        domeniu. Lucrăm zi de zi cu constructori, arhitecți și oameni care își fac casa cu mâinile lor, oferind
        lemn de calitate, verificat, la prețuri corecte.
      </p>

      <p className="text-espresso/80 leading-relaxed mb-4">
        Ne ocupăm de tot: de la cherestea brută pentru structuri, la lemn termotratat pentru terase și fațade,
        până la accesorii și produse de finisaj. Fiecare lot de lemn care intră în depozit este verificat înainte
        să ajungă la tine.
      </p>

      <div className="grid grid-cols-3 gap-4 my-10">
        <div className="bg-sawdust p-5 text-center">
          <p className="font-display text-3xl text-moss mb-1">[X]+</p>
          <p className="text-sm text-espresso/60">ani de experiență</p>
        </div>
        <div className="bg-sawdust p-5 text-center">
          <p className="font-display text-3xl text-moss mb-1">[X]+</p>
          <p className="text-sm text-espresso/60">clienți mulțumiți</p>
        </div>
        <div className="bg-sawdust p-5 text-center">
          <p className="font-display text-3xl text-moss mb-1">[X]</p>
          <p className="text-sm text-espresso/60">tipuri de produse</p>
        </div>
      </div>

      <h2 className="text-2xl font-display text-espresso mt-10 mb-3">De ce să alegi [Numele Firmei]</h2>
      <ul className="space-y-3">
        <li className="flex gap-3">
          <span className="text-moss font-display">—</span>
          <span className="text-espresso/80"><strong>Transport propriu</strong> — costuri minime de livrare, direct din depozit la tine.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-moss font-display">—</span>
          <span className="text-espresso/80"><strong>Produse verificate</strong> — doar lemn certificat și controlat calitativ.</span>
        </li>
        <li className="flex gap-3">
          <span className="text-moss font-display">—</span>
          <span className="text-espresso/80"><strong>Rabaturi pentru constructori</strong> — reduceri pentru clienți fideli și comenzi mari.</span>
        </li>
      </ul>

      <p className="text-sm text-espresso/40 mt-12 border-t border-espresso/10 pt-4">
        Textul de mai sus e un punct de plecare — înlocuiește-l cu povestea reală a firmei tale (când ați
        început, ce vă diferențiază, poze din depozit) înainte de lansare.
      </p>
    </div>
  );
}
