import goldmanSachsLogo from "@/assets/logos/goldman-sachs.png";
import jpMorganLogo from "@/assets/logos/jp-morgan.png";
import lazardLogo from "@/assets/logos/lazard.png";
import morganStanleyLogo from "@/assets/logos/morgan-stanley.png";
import bnpParibasLogo from "@/assets/logos/bnp-paribas.png";
import tresvistaLogo from "@/assets/logos/tresvista.png";
import hsbcLogo from "@/assets/logos/hsbc.png";
import standardCharteredLogo from "@/assets/logos/standard-chartered.png";

/**
 * Main's AssociatesSection logos, as a slow looping marquee under the hero
 * (Lavine, 21 Dec 2026, like xccelerate.co and levellup.co). Heading per Lavine: "Where our team has worked" (past employers, not clients). `h` is the image height in px,
 * tuned to each file's padding so every mark reads at the same visual size.
 */
const companies = [
  { name: "Goldman Sachs", logo: goldmanSachsLogo, h: 43 },
  { name: "JP Morgan", logo: jpMorganLogo, h: 34 },
  { name: "Lazard", logo: lazardLogo, h: 24 },
  { name: "Morgan Stanley", logo: morganStanleyLogo, h: 41 },
  { name: "BNP Paribas", logo: bnpParibasLogo, h: 67 },
  { name: "TresVista", logo: tresvistaLogo, h: 47 },
  { name: "HSBC", logo: hsbcLogo, h: 29 },
  { name: "Standard Chartered", logo: standardCharteredLogo, h: 30 },
];

export function LogoMarquee() {
  const row = (copy: boolean) =>
    companies.map((c) => (
      <span key={`${c.name}${copy ? "-2" : ""}`} aria-hidden={copy || undefined}>
        <img src={c.logo} alt={copy ? "" : c.name} style={{ height: c.h }} />
      </span>
    ));
  return (
    <section className="logo-marquee" aria-label="Where our team has worked">
      <div className="container">
        <h3>Where our team has worked</h3>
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
