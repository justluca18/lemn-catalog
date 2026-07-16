import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-espresso text-bone/80 mt-24">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
        <div>
          <p className="font-display text-xl text-bone mb-2">DepozitLemn</p>
          <p>Cherestea, mână de lucru și materiale pentru terase, fațade și construcții din lemn.</p>
        </div>
        <div>
          <p className="text-bone font-medium mb-2">Contact</p>
          <p>Telefon: 0700 000 000</p>
          <p>Email: contact@depozitlemn.ro</p>
        </div>
        <div>
          <p className="text-bone font-medium mb-2">Informații</p>
          <p><Link href="/despre-noi" className="hover:text-bone">Despre noi</Link></p>
          <p><Link href="/contact" className="hover:text-bone">Contact</Link></p>
          <p><Link href="/termeni-si-conditii" className="hover:text-bone">Termeni și Condiții</Link></p>
        </div>
        <div>
          <p className="text-bone font-medium mb-2">Companie</p>
          <p>© {new Date().getFullYear()} DepozitLemn SRL. Toate drepturile rezervate.</p>
          <p className="mt-2 text-bone/50">Prețurile afișate includ TVA.</p>
        </div>
      </div>
    </footer>
  );
}
