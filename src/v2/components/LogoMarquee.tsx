import lazardLogo from "@/assets/logos/lazard.png";
import bnpParibasLogo from "@/assets/logos/bnp-paribas.png";
import standardCharteredLogo from "@/assets/logos/standard-chartered.png";
import deutscheBankLogo from "@/assets/logos/deutsche-bank.svg";
import citiLogo from "@/assets/logos/citi.svg";
import ubsLogo from "@/assets/logos/ubs.svg";
import bnyLogo from "@/assets/logos/bny.svg";
import allianceBernsteinLogo from "@/assets/logos/alliancebernstein.svg";
import creditAgricoleCibLogo from "@/assets/logos/credit-agricole-cib.svg";
import coreweaveLogo from "@/assets/logos/coreweave.svg";
import flutterwaveLogo from "@/assets/logos/flutterwave.png";

/**
 * Main's AssociatesSection logos, as a slow looping marquee under the hero
 * (Lavine, 21 Dec 2026, like xccelerate.co and levellup.co). Heading per Lavine: "Where we have worked" (21 Dec 2026).
 * Past employers of named team and board members ONLY, never clients (Lavine, 21 Dec 2026). Every firm here is backed
 * by a cited source naming the person: zenith-geo/team-employers-2026-12-21.md in the cockpit repo.
 * `h` is the image height in px, tuned to each file's padding and ink density so every mark reads at the same visual weight.
 */
const companies = [
  { name: "Lazard", logo: lazardLogo, h: 24 }, // Lavine Hemlani
  { name: "BNP Paribas", logo: bnpParibasLogo, h: 64 }, // Thierry Olive, Shalen Shivpuri
  { name: "Standard Chartered", logo: standardCharteredLogo, h: 32 }, // Richard Pattle
  { name: "Deutsche Bank", logo: deutscheBankLogo, h: 27 }, // Raymond O'Leary
  { name: "Citi", logo: citiLogo, h: 30 }, // Raymond O'Leary
  { name: "UBS", logo: ubsLogo, h: 30 }, // Raymond O'Leary (UBS Warburg)
  { name: "BNY", logo: bnyLogo, h: 17 }, // Raymond O'Leary (BNY Mellon)
  { name: "AllianceBernstein", logo: allianceBernsteinLogo, h: 32 }, // Elle Xu
  { name: "Crédit Agricole CIB", logo: creditAgricoleCibLogo, h: 21 }, // Shalen Shivpuri
  { name: "CoreWeave", logo: coreweaveLogo, h: 18 }, // Evan Meagher
  { name: "Flutterwave", logo: flutterwaveLogo, h: 22 }, // Jimmy Ku
];

/*
 * Held back: logos from main's AssociatesSection with no team or board member found who worked there
 * (checked 21 Dec 2026). Re-add only with a cited source naming the person.
 *
 * import goldmanSachsLogo from "@/assets/logos/goldman-sachs.png";   { name: "Goldman Sachs", logo: goldmanSachsLogo, h: 43 }
 * import jpMorganLogo from "@/assets/logos/jp-morgan.png";           { name: "JP Morgan", logo: jpMorganLogo, h: 34 }
 * import morganStanleyLogo from "@/assets/logos/morgan-stanley.png"; { name: "Morgan Stanley", logo: morganStanleyLogo, h: 41 }
 * import tresvistaLogo from "@/assets/logos/tresvista.png";          { name: "TresVista", logo: tresvistaLogo, h: 47 }
 * import hsbcLogo from "@/assets/logos/hsbc.png";                    { name: "HSBC", logo: hsbcLogo, h: 29 }
 */

export function LogoMarquee() {
  const row = (copy: boolean) =>
    companies.map((c) => (
      <span key={`${c.name}${copy ? "-2" : ""}`} aria-hidden={copy || undefined}>
        <img src={c.logo} alt={copy ? "" : c.name} style={{ height: c.h }} />
      </span>
    ));
  return (
    <section className="logo-marquee" aria-label="Where we have worked">
      <div className="container">
        <h3>Where we have worked</h3>
      </div>
      <div className="lm-mask">
        <div className="lm-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
