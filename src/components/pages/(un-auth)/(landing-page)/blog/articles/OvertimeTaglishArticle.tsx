import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { overtimeTaglishFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const h3 = { fontSize: "1.15rem", fontWeight: "700", color: "#111827", marginTop: "1.5rem", marginBottom: "0.5rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;
const mistake = { marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" } as const;

const rates = [
  { d: "Ordinaryong araw", r: "125%", a: "₱117.97", b: "₱112.19" },
  { d: "Ordinaryong araw, night shift (10 PM hanggang 6 AM)", r: "137.5%", a: "₱129.77", b: "₱123.41" },
  { d: "Rest day o special non-working day", r: "169%", a: "₱159.49", b: "₱151.68" },
  { d: "Special non-working day na rest day din", r: "195%", a: "₱184.03", b: "₱175.01" },
  { d: "Regular holiday", r: "260%", a: "₱245.38", b: "₱233.35" },
  { d: "Regular holiday na rest day din", r: "338%", a: "₱318.99", b: "₱303.36" },
  { d: "Double regular holiday", r: "390%", a: "₱368.06", b: "₱350.03" },
];

const examples = [
  { n: "1", s: "2 oras na OT sa ordinaryong araw, ₱755 kada araw", b: "₱94.375 x 125% x 2 oras", p: "₱235.94" },
  { n: "2", s: "3 oras na OT sa ordinaryong araw, ₱755 kada araw", b: "₱94.375 x 125% x 3 oras", p: "₱353.91" },
  { n: "3", s: "Buwanang ₱20,000, Monday to Friday, 2 oras na OT", b: "₱240,000 ÷ 261 = ₱919.54 kada araw; ÷ 8 = ₱114.94 kada oras; x 125% x 2 oras", p: "₱287.36" },
  { n: "4", s: "Buwanang ₱30,000, Monday to Friday, 2 oras na OT", b: "₱360,000 ÷ 261 = ₱1,379.31 kada araw; ÷ 8 = ₱172.41 kada oras; x 125% x 2 oras", p: "₱431.03" },
  { n: "5", s: "10 oras na trabaho sa rest day, ₱755 kada araw", b: "Unang 8 oras: ₱755 x 130% = ₱981.50. OT: ₱94.375 x 169% x 2 = ₱318.99", p: "₱1,300.49" },
  { n: "6", s: "10 oras na trabaho sa regular holiday, ₱755 kada araw", b: "Unang 8 oras: ₱755 x 200% = ₱1,510.00. OT: ₱94.375 x 260% x 2 = ₱490.75", p: "₱2,000.75" },
];

const OvertimeTaglishArticle = () => {
  return (
    <div style={{ background: "#ffffff" }}>
      <main className="min-h-screen pt-16">

        {/* Hero */}
        <section className="pt-20 pb-12 relative overflow-hidden lp-dot-grid-light lp-hero-glow" style={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
          <div className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent, #ffffff)" }} />
          <div className="lp-section-container relative z-10 max-w-3xl mx-auto">
            <ScrollFadeIn>
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-6"
                style={{ background: "rgba(255,193,7,0.1)", color: "hsl(38, 92%, 38%)" }}>
                Payroll Compliance
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-6" style={{ lineHeight: "1.25" }}>
                Magkano ang Overtime Pay Per Hour? Paano Mag-compute (₱755 sa Metro Manila, 2026)
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Ang overtime pay ay ang hourly rate (daily rate ÷ 8) na minu-multiply sa rate ng araw: 125% sa ordinaryong araw, 169% sa rest day o special non-working day, at 260% sa regular holiday. Sa ₱755 na minimum wage sa Metro Manila, iyon ay ₱117.97, ₱159.49 at ₱245.38 kada oras ng OT.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "1.5rem" }}>
                <span>By YAHSHUA HRIS Team</span>
                <span>·</span>
                <span>December 2026</span>
                <span>·</span>
                <span>6 min read</span>
              </div>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Featured Image */}
        <div className="lp-section-container max-w-3xl mx-auto pt-10 pb-0">
          <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: "360px" }}>
            <Image
              src="/blog/magkano-ang-overtime-pay-per-hour-2026.png"
              alt="Magkano ang overtime pay per hour: formula at OT rate sa ₱755 na minimum wage"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Article Body */}
        <article className="py-16">
          <div className="lp-section-container max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none" style={{ color: "#374151", lineHeight: "1.8" }}>

              {/* Verification callout */}
              <div style={{ background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "2.5rem" }}>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 22, 2026.</strong> Ang mga rate ay galing sa Articles 87 hanggang 89 ng Labor Code at sa Handbook on Workers&apos; Statutory Monetary Benefits ng DOLE. Ang ₱755 ay ang minimum wage sa NCR sa ilalim ng Wage Order No. NCR-28, epektibo noong September 26, 2026. Ang mga halimbawa ay sarili naming arithmetic. Ito ay gabay lamang at hindi legal advice.
                </p>
              </div>

              {/* H2: Formula */}
              <h2 style={{ ...h2, marginTop: 0 }}>Ang Formula ng Overtime Pay</h2>
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "1.5rem" }}>
                <p style={{ margin: 0, color: "#111827", fontWeight: "600", fontSize: "1.05rem" }}>
                  Overtime pay = (daily rate ÷ 8) x rate ng araw x oras ng overtime
                </p>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Ang overtime ay ang oras na lampas sa walong oras na trabaho sa isang araw. Tatlong hakbang lang ang computation.
              </p>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Hanapin ang hourly rate.</strong> I-divide ang daily rate sa 8. Sa ₱755, ₱755 ÷ 8 = ₱94.375.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Piliin ang rate ng araw.</strong> 125% sa ordinaryong araw. Iba ang rate sa rest day at holiday (tingnan ang table sa ibaba).</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>I-multiply sa oras ng OT.</strong> Para sa 2 oras sa ordinaryong araw: ₱94.375 x 125% x 2 = ₱235.94.</li>
              </ol>
              <p style={{ marginBottom: "2.5rem" }}>
                Ito ang minimum na itinatakda ng Article 87 ng Labor Code: ang regular na rate at hindi bababa sa 25% pa sa ordinaryong araw, at ang rate ng unang walong oras at hindi bababa sa 30% pa sa rest day at holiday. Kung mas mataas ang ibinibigay ng kumpanya sa kontrata o CBA, iyon ang masusunod.
              </p>

              {/* H2: Rates by day */}
              <h2 style={h2}>Magkano ang OT Per Oras sa ₱755 (Metro Manila)</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                Mula September 26, 2026, ₱755 ang minimum wage sa NCR para sa non-agriculture workers, at ₱718 para sa agriculture, at sa maliliit na service, retail at manufacturing na establisimyento. Ito ang bayad kada oras ng overtime:
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Araw ng OT</th>
                      <th style={{ ...th, textAlign: "right" }}>Rate</th>
                      <th style={{ ...th, textAlign: "right" }}>Kada oras sa ₱755</th>
                      <th style={{ ...th, textAlign: "right" }}>Kada oras sa ₱718</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.map((row, i) => (
                      <tr key={row.d} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.d}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151", textAlign: "right", whiteSpace: "nowrap" }}>{row.r}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "600", textAlign: "right", whiteSpace: "nowrap" }}>{row.a}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151", textAlign: "right", whiteSpace: "nowrap" }}>{row.b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "1rem" }}>
                Ginamit ang hindi pa naka-round na hourly rate na ₱94.375 (₱755) at ₱89.75 (₱718). Ang special working day ay itinuturing na ordinaryong araw, kaya 125% din ang OT. Ang night shift ay ang trabaho mula 10:00 PM hanggang 6:00 AM, na may dagdag na 10% na night shift differential.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Ang ₱755 ay ang kasalukuyang minimum sa NCR. Kung magkaroon ng bagong wage order, palitan lang ang daily rate sa formula, dahil hindi nagbabago ang mga multiplier. Para sa ibang rehiyon, tingnan ang aming{" "}
                <Link href="/blog/minimum-wage-philippines-2026-by-region" style={link}>gabay sa minimum wage ayon sa rehiyon</Link>. Para sa buong detalye ng bawat rate, basahin ang aming{" "}
                <Link href="/blog/overtime-pay-computation-philippines" style={link}>English guide sa overtime pay computation</Link>.
              </p>

              {/* H2: 25% / 30% of 755 */}
              <h2 style={h2}>Magkano ang 25% at 30% ng ₱755?</h2>
              <p style={{ marginBottom: "1rem" }}>
                Madalas hanapin ang &quot;30% ng 755&quot; at &quot;25% ng 755&quot;. Ang sagot ay ₱226.50 at ₱188.75, pero hindi ito ang bayad sa overtime kada oras. Ang 25% at 30% ay dagdag sa hourly rate, hindi sa buong daily rate.
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Dagdag</th>
                      <th style={{ ...th, textAlign: "right" }}>Sa daily rate (₱755)</th>
                      <th style={{ ...th, textAlign: "right" }}>Sa hourly rate (₱94.375)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { a: "25%", d: "₱188.75", h: "₱23.59" },
                      { a: "30%", d: "₱226.50", h: "₱28.31" },
                    ].map((row, i) => (
                      <tr key={row.a} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.a}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151", textAlign: "right" }}>{row.d}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151", textAlign: "right" }}>{row.h}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Kaya sa ordinaryong araw, ang OT ay ₱94.375 + ₱23.59 = ₱117.97 kada oras (125%). Ang ₱226.50 naman, na 30% ng daily rate, ay ang dagdag sa unang walong oras kapag nagtrabaho sa rest day o special non-working day: ₱755 x 130% = ₱981.50, na ₱226.50 na higit sa ₱755. Ang overtime sa mga araw na iyon ay hiwalay at kinukuwenta sa hourly rate.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Isang karaniwang pagkakamali ang pagdagdag ng 30 puntos lang sa rate ng araw. Sa regular holiday, 200% + 30% = 230% ay mali. Ang tama ay 200% x 130% = 260%, dahil ang overtime ay itinutuloy sa rate ng araw.
              </p>

              {/* H2: Examples */}
              <h2 style={h2}>Mga Halimbawa ng Computation</h2>
              <p style={{ marginBottom: "1rem" }}>
                Lahat ng halimbawa sa ibaba ay sarili naming arithmetic, gamit ang formula sa itaas at ang ₱755 na minimum wage sa NCR.
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>#</th>
                      <th style={{ ...th, textAlign: "left" }}>Sitwasyon</th>
                      <th style={{ ...th, textAlign: "left" }}>Computation</th>
                      <th style={{ ...th, textAlign: "right" }}>Bayad</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examples.map((row, i) => (
                      <tr key={row.n} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent", verticalAlign: "top" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "600" }}>{row.n}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.b}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "600", textAlign: "right", whiteSpace: "nowrap" }}>{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "1rem" }}>
                Sa halimbawa #3, ginamit ang hindi pa naka-round na hourly rate na ₱114.9425, kaya ₱287.36 ang total at hindi ₱287.35. Sa #5 at #6, ang unang walong oras ay hiwalay na bayad sa overtime, at idinadagdag ang dalawa para sa kabuuang bayad ng araw.
              </p>

              <h3 style={h3}>Kung buwanan ang sahod mo</h3>
              <p style={{ marginBottom: "1rem" }}>
                Daily rate pa rin ang panimulang numero. Gawing daily rate ang buwanang sahod gamit ang annual factor na tugma sa schedule mo:
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Schedule</th>
                      <th style={{ ...th, textAlign: "left" }}>Daily rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Monday to Friday (5-day week)", f: "Buwanang sahod x 12 ÷ 261" },
                      { s: "Monday to Saturday (6-day week)", f: "Buwanang sahod x 12 ÷ 313" },
                      { s: "Bayad sa bawat araw ng taon, kasama ang rest day", f: "Buwanang sahod x 12 ÷ 365" },
                    ].map((row, i) => (
                      <tr key={row.s} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.f}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                Gamitin ang parehong factor sa overtime, holiday pay at absences. Ang rest day overtime ng buwanang empleyado ay may sariling detalye, na ipinaliwanag namin sa{" "}
                <Link href="/blog/rest-day-overtime-rdot-computation-philippines" style={link}>gabay sa RDOT computation</Link>. Para sa unang walong oras sa holiday, tingnan ang{" "}
                <Link href="/blog/philippine-holiday-pay-computation-guide" style={link}>gabay sa holiday pay</Link>.
              </p>

              {/* H2: Who is covered */}
              <h2 style={h2}>Sino ang May Overtime Pay at Sino ang Wala</h2>
              <p style={{ marginBottom: "1rem" }}>
                Sakop ng overtime pay ang karamihan ng rank-and-file na empleyado sa pribadong sektor. Ayon sa Article 82 ng Labor Code, hindi sakop ang mga sumusunod:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>Mga empleyado ng gobyerno</li>
                <li style={{ marginBottom: "0.5rem" }}>Managerial employees at members ng managerial staff</li>
                <li style={{ marginBottom: "0.5rem" }}>Field personnel na hindi matukoy nang may makatwirang katiyakan ang oras ng trabaho</li>
                <li style={{ marginBottom: "0.5rem" }}>Dependent family members ng employer</li>
                <li style={{ marginBottom: "0.5rem" }}>Domestic workers at mga nasa personal service ng ibang tao</li>
                <li style={{ marginBottom: "0.5rem" }}>Mga bayad ayon sa resulta, sa ilalim ng mga patakaran ng DOLE</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                Ang aktwal na trabaho ang batayan, hindi ang titulo. Ang empleyadong may titulong &quot;supervisor&quot; pero walang tunay na managerial na tungkulin ay maaari pa ring may karapatan sa overtime pay.
              </p>

              {/* H2: Mistakes */}
              <h2 style={h2}>Mga Karaniwang Pagkakamali sa Overtime</h2>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>125% sa lahat ng araw.</strong> Ang 125% ay para lang sa ordinaryong araw. Sa rest day at holiday, 169%, 260% o 338% ang OT.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Pagbawas ng undertime sa OT.</strong> Ayon sa Article 88, hindi mababawasan ang overtime pay ng undertime sa ibang araw. Kung umuwi nang maaga sa Monday at nag-OT sa Tuesday, bayad pa rin ang OT sa Tuesday, at hiwalay na ibabawas ang undertime.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Titulo bilang dahilan ng exemption.</strong> Ang Article 82 ay tungkol sa aktwal na tungkulin ng empleyado, hindi sa titulo.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Pilit na overtime.</strong> Ayon sa Article 89, puwede lang itong iutos sa mga tiyak na sitwasyon, gaya ng national o local emergency, sakuna, agarang trabaho sa makina o kagamitan, at pagpigil sa pagkasira ng perishable goods. Sa labas nito, boluntaryo ang overtime. Bayad pa rin ito sa tamang rate.
              </p>
              <p style={{ ...mistake, marginBottom: "2.5rem" }}>
                <strong style={{ color: "#111827" }}>Lumang daily rate.</strong> Kapag tumaas ang minimum wage, tumataas din ang overtime rate mula sa effective date. Sa Metro Manila, ang OT mula September 26, 2026 ay kinukuwenta sa ₱755 at hindi sa ₱695. Tingnan ang aming{" "}
                <Link href="/blog/ncr-minimum-wage-2026" style={link}>gabay sa NCR minimum wage</Link>.
              </p>

              {/* H2: Tax */}
              <h2 style={h2}>Buwis ba ang Overtime Pay?</h2>
              <p style={{ marginBottom: "2.5rem" }}>
                Para sa minimum wage earners, hindi: exempt sa income tax ang overtime pay, holiday pay, night shift differential at hazard pay nila, ayon sa TRAIN Law (RA 10963). Para sa ibang empleyado, taxable compensation ang overtime pay at hindi ito bahagi ng ₱90,000 na exemption para sa 13th month pay at iba pang benepisyo. Kasama ito sa{" "}
                <Link href="/blog/year-end-tax-annualization-philippines-2026" style={link}>year-end tax annualization</Link> tuwing December.
              </p>

              {/* H2: Not paid */}
              <h2 style={h2}>Paano Kung Hindi Tama ang Bayad sa Overtime Mo</h2>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Kunin ang payslip at ang time records mo, at ikumpara sa formula sa itaas: daily rate ÷ 8 x rate ng araw x oras ng OT.</li>
                <li style={{ marginBottom: "0.5rem" }}>Magtanong sa HR o payroll nang nakasulat at itanong kung anong daily rate at anong rate ng araw ang ginamit nila. Madalas, 125% ang inilapat sa rest day o holiday, o lumang daily rate ang gamit.</li>
                <li style={{ marginBottom: "0.5rem" }}>Kung hindi pa rin naaayos, maaari kang magsampa ng request for assistance sa DOLE sa pamamagitan ng Single Entry Approach (SEnA), na libre.</li>
              </ol>
              <p style={{ marginBottom: "2.5rem" }}>
                Ito ay pangkalahatang gabay at hindi legal advice. Para sa partikular na kaso, kumonsulta sa DOLE field office o sa isang labor lawyer.
              </p>

              {/* H2: For HR */}
              <h2 style={h2}>Para sa HR at Payroll: Ayusin ang Overtime Run</h2>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>Gamitin ang approved na overtime requests at ang aktwal na time records, hindi ang naka-schedule na oras.</li>
                <li style={{ marginBottom: "0.5rem" }}>Itakda ang tamang rate ayon sa uri ng araw para sa bawat empleyado: ordinaryo, rest day, special day o regular holiday.</li>
                <li style={{ marginBottom: "0.5rem" }}>I-update ang daily rate sa petsa ng bawat bagong wage order, at hatiin ang mga cutoff na tumatawid sa petsang iyon.</li>
                <li style={{ marginBottom: "0.5rem" }}>Ihiwalay ang overtime sa basic salary. Hindi ito kasama sa computation ng 13th month pay, na makikita sa aming{" "}
                  <Link href="/blog/paano-mag-compute-13th-month-pay-2026" style={link}>gabay sa 13th month pay</Link>.
                </li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                Ang rates dito ay ang minimum ng batas. Kung may mas mataas na ibinibigay ang kumpanya sa kontrata o CBA, ang mas mataas na halaga ang masusunod.
              </p>

              {/* YAHSHUA CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA HRIS comes with YAHSHUA One Payroll.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Book a free demo and ask how your payroll team can compute overtime, night differential, holiday and rest-day pay from attendance and approved overtime requests.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles payroll compliance <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Mga Madalas Itanong</h2>
              {overtimeTaglishFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === overtimeTaglishFaqs.length - 1 ? "3rem" : "2rem" }}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#111827", marginBottom: "0.5rem" }}>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}

              {/* Author */}
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "2rem", marginTop: "2rem" }}>
                <p style={{ color: "#9ca3af", fontSize: "0.85rem" }}>
                  Written by <strong style={{ color: "#6b7280" }}>YAHSHUA HRIS Team</strong> · Published December 2026
                </p>
                <p style={{ color: "#d1d5db", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  Sources:{" "}
                  <a href="https://lawphil.net/statutes/presdecs/pd1974/pd_442_1974.html" target="_blank" rel="noopener noreferrer">Labor Code of the Philippines</a>, Articles 82, 87, 88 and 89;{" "}
                  <a href="https://bwc.dole.gov.ph/wp-content/uploads/2024/10/Workers-Statutory-Monetary-Benefits-Handbook-2024-Edition.pdf" target="_blank" rel="noopener noreferrer">DOLE Handbook on Workers&apos; Statutory Monetary Benefits</a>;{" "}
                  <a href="https://nwpc.dole.gov.ph/wp-content/uploads/2026/10/Latest-Wage-Orders-Matrix-2026-2027-As-of-10-October-2026.pdf" target="_blank" rel="noopener noreferrer">NWPC Latest Wage Orders Matrix</a> on Wage Order No. NCR-28; the TRAIN Law (RA 10963) on minimum wage earner exemptions. Verified December 22, 2026. This article does not constitute legal advice.
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* Related reading */}
        <section className="pb-16">
          <div className="lp-section-container max-w-3xl mx-auto">
            <div className="rounded-xl p-6" style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.06)" }}>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Related Reading</p>
              <ul className="space-y-2">
                <li>
                  <Link href="/blog/overtime-pay-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Overtime Pay Computation in the Philippines (2026): Rates, Formula, and ₱755 Examples →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/rest-day-overtime-rdot-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    RDOT Computation: Rest Day Overtime Rate and Examples →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-holiday-pay-computation-guide" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Holiday Pay Computation Guide →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/night-differential-holiday-pay-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Night Differential and Holiday Pay Stacking →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/ncr-minimum-wage-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Metro Manila Minimum Wage 2026: NCR-28 Rates →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/paano-mag-compute-13th-month-pay-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Paano Mag-compute ng 13th Month Pay 2026: 6 na Halimbawa →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* End CTA */}
        <section className="py-16" style={{ background: "#FFFBF0", borderTop: "1px solid rgba(255,193,7,0.2)" }}>
          <div className="lp-section-container max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "hsl(38, 92%, 38%)" }}>YAHSHUA HRIS</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4" style={{ lineHeight: "1.3" }}>
              Ask how payroll computes overtime.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask how it applies overtime rates for each type of day.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=overtime_taglish"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl text-white transition-all hover:gap-3"
              style={{ background: "hsl(38, 92%, 45%)" }}
            >
              Book a free demo <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Back to blog */}
        <section className="py-12" style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }}>
          <div className="lp-section-container max-w-3xl mx-auto">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
};

export default OvertimeTaglishArticle;
