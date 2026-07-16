const SECTION = "text-2xl font-display text-espresso mt-10 mb-3";
const SUB = "text-lg font-display text-espresso mt-6 mb-2";
const P = "text-espresso/80 leading-relaxed mb-3";

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <p className="spec-tag mb-4">Document legal</p>
      <h1 className="font-display text-4xl text-espresso mb-4">Termeni și Condiții</h1>
      <p className="text-espresso/50 mb-10">Ultima actualizare: [completează data]</p>

      <p className={P}>
        Acest document descrie termenii și condițiile de utilizare a site-ului și de achiziționare a produselor
        comercializate de <strong>[Numele Firmei SRL]</strong>. Accesarea și utilizarea site-ului implică
        acceptarea acestor termeni.
      </p>

      <h2 className={SECTION}>1. Date de identificare</h2>
      <p className={P}>
        [Numele Firmei SRL], cu sediul social în [adresa completă], înregistrată la Registrul Comerțului sub
        nr. [Nr. Reg. Com.], CUI [CUI], capital social [suma] lei, telefon [telefon], email [email].
      </p>

      <h2 className={SECTION}>2. Definiții</h2>
      <p className={P}>
        <strong>Vânzător</strong> — [Numele Firmei SRL]. <strong>Client</strong> — persoana fizică sau juridică ce
        plasează o comandă pe site. <strong>Produse</strong> — bunurile din categoria materialelor de lemn
        prezentate pe site. <strong>Comandă</strong> — solicitarea de cumpărare transmisă de Client prin
        intermediul site-ului.
      </p>

      <h2 className={SECTION}>3. Comanda</h2>
      <p className={P}>
        Comanda se plasează prin adăugarea produselor dorite în coșul de cumpărături și finalizarea procesului
        de plată. Contractul se consideră încheiat în momentul confirmării plății. Clientul are obligația de a
        furniza date de contact corecte și complete.
      </p>

      <h2 className={SECTION}>4. Prețuri și plată</h2>
      <p className={P}>
        Toate prețurile afișate pe site sunt exprimate în lei (RON) și <strong>includ TVA</strong> (cota
        standard de 19%, conform legislației în vigoare). Plata se efectuează online, cu cardul, printr-un
        procesator de plăți securizat. Vânzătorul nu stochează și nu are acces la datele cardului bancar.
      </p>

      <h2 className={SECTION}>5. Livrare</h2>
      <p className={P}>
        Clientul poate alege între ridicarea personală a produselor din depozit (gratuit) sau livrare la adresa
        indicată, contra unei taxe de transport afișate la finalizarea comenzii. Pentru comenzi de cantități
        mari, costul de transport poate fi stabilit individual, prin contactarea Clientului. Termenele de
        livrare estimate sunt comunicate telefonic sau prin email după confirmarea comenzii.
      </p>

      <h2 className={SECTION}>6. Dreptul de retragere (retur)</h2>
      <p className={P}>
        În conformitate cu OUG 34/2014, Clientul persoană fizică are dreptul de a se retrage din contract, fără
        a fi necesară justificarea deciziei, în termen de <strong>14 zile calendaristice</strong> de la
        primirea produselor.
      </p>
      <p className={P}>
        Produsele returnate trebuie să fie în starea în care au fost livrate, nefolosite și, pe cât posibil, cu
        ambalajul original. Costurile de returnare a produselor sunt suportate de Client, cu excepția cazurilor
        în care produsul este defect sau necorespunzător comenzii. Datorită specificului produselor (materiale
        de lemn tăiate/procesate la comandă, conform specificațiilor Clientului), dreptul de retragere poate fi
        limitat pentru produsele personalizate/croite special, conform art. 16 din OUG 34/2014.
      </p>
      <p className={P}>
        Rambursarea se face în cel mult 14 zile de la primirea produselor returnate, prin aceeași metodă de
        plată folosită la comandă.
      </p>

      <h2 className={SECTION}>7. Garanții și reclamații</h2>
      <p className={P}>
        Produsele beneficiază de garanțiile legale prevăzute de Legea 449/2003 și Codul Civil. Pentru
        reclamații privind calitatea produselor, Clientul poate contacta Vânzătorul la datele de contact
        afișate pe site, în termen rezonabil de la constatarea neconformității.
      </p>

      <h2 className={SECTION}>8. Prelucrarea datelor cu caracter personal</h2>
      <p className={P}>
        [Numele Firmei SRL] prelucrează datele cu caracter personal furnizate de Client (nume, adresă, telefon,
        email) exclusiv în scopul procesării comenzilor și comunicării legate de acestea, în conformitate cu
        Regulamentul (UE) 2016/679 (GDPR). Datele nu sunt vândute sau transmise unor terți în scopuri
        comerciale, cu excepția procesatorului de plăți și, dacă e cazul, a firmei de curierat necesare
        livrării.
      </p>
      <p className={P}>
        Clientul are dreptul de acces, rectificare, ștergere, restricționare a prelucrării și portabilitate a
        datelor sale, exercitabile prin contactarea Vânzătorului la adresa de email afișată pe site.
      </p>

      <h2 className={SECTION}>9. Soluționarea litigiilor</h2>
      <p className={P}>
        Eventualele litigii se soluționează pe cale amiabilă. Clientul poate apela la Autoritatea Națională
        pentru Protecția Consumatorilor (ANPC) sau la platforma europeană de soluționare online a litigiilor
        (SOL), disponibilă la adresa{" "}
        <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="text-moss underline">
          ec.europa.eu/consumers/odr
        </a>
        . Dacă nu se ajunge la o soluție amiabilă, litigiile se supun instanțelor competente din România.
      </p>

      <h2 className={SECTION}>10. Dispoziții finale</h2>
      <p className={P}>
        Vânzătorul își rezervă dreptul de a modifica acești termeni și condiții. Modificările intră în vigoare
        de la data publicării pe site. Continuarea utilizării site-ului după publicarea modificărilor
        reprezintă acceptarea acestora.
      </p>

      <p className="text-sm text-espresso/40 mt-12 border-t border-espresso/10 pt-4">
        Acest document este un model general, oferit ca punct de plecare, și nu reprezintă consultanță juridică.
        Recomandăm revizuirea lui de către un avocat/consultant, mai ales înainte de lansarea publică a
        magazinului.
      </p>
    </div>
  );
}
