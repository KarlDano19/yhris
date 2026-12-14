import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { thirteenthMonthTaglishFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;

const examples = [
  { n: "1", s: "Buong taon, walang pagbabago sa sahod", b: "₱20,000 x 12 buwan = ₱240,000 ÷ 12", p: "₱20,000.00" },
  { n: "2", s: "Bagong hire na nagsimula ng August 1", b: "₱20,000 x 5 buwan = ₱100,000 ÷ 12", p: "₱8,333.33" },
  { n: "3", s: "May pagtaas ng sahod sa July", b: "(₱20,000 x 6) + (₱22,000 x 6) = ₱252,000 ÷ 12", p: "₱21,000.00" },
  { n: "4", s: "May unpaid leave (halimbawa ng DOLE)", b: "₱228,010.04 basic salary na kinita ÷ 12", p: "₱19,000.84" },
  { n: "5", s: "Daily-paid na minimum wage sa NCR, buong taon", b: "₱755 x 313 araw = ₱236,315 ÷ 12", p: "₱19,692.92" },
  { n: "6", s: "Nag-resign sa katapusan ng September (halimbawa ng DOLE)", b: "₱177,236.28 basic salary na kinita ÷ 12", p: "₱14,769.69" },
];

const ThirteenthMonthTaglishArticle = () => {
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
                Paano Mag-compute ng 13th Month Pay 2026: 6 na Halimbawa, Mula Bagong Hire Hanggang Nag-resign
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Ang 13th month pay ay ang kabuuang basic salary na talagang kinita mo mula January 1 hanggang December 31, hinati sa 12. Dapat itong bayad bago o sa December 24, 2026. Narito ang formula, ang anim na halimbawa ayon sa sitwasyon mo, at kung ano ang kasama at hindi kasama sa basic salary.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "1.5rem" }}>
                <span>By YAHSHUA HRIS Team</span>
                <span>·</span>
                <span>December 2026</span>
                <span>·</span>
                <span>7 min read</span>
              </div>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Featured Image */}
        <div className="lp-section-container max-w-3xl mx-auto pt-10 pb-0">
          <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: "360px" }}>
            <Image
              src="/blog/paano-mag-compute-13th-month-pay-2026.png"
              alt="Paano mag-compute ng 13th month pay 2026: gabay na may anim na halimbawa"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 14, 2026.</strong> Ang mga petsa at ang mga halimbawa ng DOLE ay galing sa Labor Advisory No. 21, Series of 2026, na inilabas noong November 6, 2026, ayon sa mga ulat ng Philippine News Agency, PMAP, PeoplesHR at AJA Law. Ang ibang halimbawa dito ay sarili naming arithmetic, at minarkahan namin ang mga ito. Ito ay gabay lamang at hindi legal advice.
                </p>
              </div>

              {/* H2: Formula */}
              <h2 style={h2}>Ang Formula ng 13th Month Pay</h2>
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "1.5rem" }}>
                <p style={{ margin: 0, color: "#111827", fontWeight: "600", fontSize: "1.05rem" }}>
                  13th month pay = kabuuang basic salary na kinita mula January 1 hanggang December 31 (o hanggang huling araw mo) ÷ 12
                </p>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Ito ang minimum na itinatakda ng Presidential Decree No. 851: hindi bababa sa one-twelfth (1/12) ng total basic salary na kinita ng empleyado sa loob ng calendar year. Dalawang bagay ang dapat tandaan.
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Kinita, hindi kontrata.</strong> Ang binibilang ay ang basic salary na talagang nabayaran sa iyo. Ang unpaid na absent ay binabawas, pero ang paid leave ay hindi.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Total ng taon, hindi ang kasalukuyang sahod.</strong> Kung nagbago ang sahod mo sa gitna ng taon, idagdag ang lahat ng kinita mo bago hatiin sa 12.</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                May kalkulador din kami sa aming{" "}
                <Link href="/blog/13th-month-pay-computation-philippines-2026" style={link}>gabay sa 13th month pay computation</Link>{" "}
                kung gusto mong i-type na lang ang numbers mo.
              </p>

              {/* H2: Basic salary */}
              <h2 style={h2}>Ano ang Kasama at Hindi Kasama sa Basic Salary</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Kasama sa computation</th>
                      <th style={{ ...th, textAlign: "left" }}>Hindi kasama</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { y: "Regular na basic salary na nabayaran", n: "Overtime pay" },
                      { y: "Paid leave (bayad ang araw na absent)", n: "Night shift differential" },
                      { y: "Sahod ng piece-rate worker mula sa output niya", n: "Holiday pay at premium pay sa rest day o special day" },
                      { y: "Allowance o benepisyong isinama sa basic salary ng kontrata, CBA o patakaran ng kumpanya", n: "Cost-of-living allowance at iba pang allowance na hindi bahagi ng basic salary" },
                      { y: "", n: "Cash equivalent ng unused vacation at sick leave" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.y}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                Ang mga nasa kanang column ay hindi binibilang maliban kung ang kontrata, collective bargaining agreement o matagal nang gawi ng kumpanya ay itinuturing silang bahagi ng basic salary. Sa halimbawa ng DOLE para sa empleyadong may fixed wage plus commission, ang fixed wage lang ang ginamit sa computation.
              </p>

              {/* H2: Examples */}
              <h2 style={h2}>6 na Halimbawa ng Computation</h2>
              <p style={{ marginBottom: "1rem" }}>
                Hanapin ang sitwasyon na pinakamalapit sa iyo. Ang #4 at #6 ay mula sa mga halimbawa ng DOLE sa Labor Advisory No. 21. Ang #1, #2 at #3 ay sarili naming arithmetic. Ang #5 ay gumagamit ng ₱755 na minimum wage sa NCR at ng 313 araw na ginamit ng DOLE para sa anim na araw na workweek.
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>#</th>
                      <th style={{ ...th, textAlign: "left" }}>Sitwasyon</th>
                      <th style={{ ...th, textAlign: "left" }}>Computation</th>
                      <th style={{ ...th, textAlign: "left" }}>13th month pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examples.map((row, i) => (
                      <tr key={row.n} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "600" }}>{row.n}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.b}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151", fontWeight: "600" }}>{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#111827", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Bagong hire: bilangin ang buwan na nagtrabaho</h3>
              <p style={{ marginBottom: "1rem" }}>
                Kung nagsimula ka ng August 1 sa ₱20,000 kada buwan, limang buwan ang kinita mo, kaya ₱100,000 ÷ 12 = ₱8,333.33. Basta nakapagtrabaho ka ng hindi bababa sa isang buwan sa taong iyon, may karapatan ka sa pro-rated na 13th month pay.
              </p>

              <h3 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#111827", marginTop: "1.5rem", marginBottom: "0.5rem" }}>May pagtaas ng sahod: huwag gamitin ang pinakabagong rate lang</h3>
              <p style={{ marginBottom: "1rem" }}>
                Sa halimbawa #3, ang sahod ay ₱20,000 sa unang anim na buwan at ₱22,000 sa huling anim. Ang total na kinita ay ₱252,000, kaya ₱21,000 ang 13th month pay. Mali ang ₱22,000, dahil hindi buong taon mo itong kinita.
              </p>

              <h3 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#111827", marginTop: "1.5rem", marginBottom: "0.5rem" }}>May leave: ang unpaid lang ang nagbabawas</h3>
              <p style={{ marginBottom: "1rem" }}>
                Sa halimbawa ng DOLE, ang buwanang basic salary ay ₱19,692.92 (₱755 x 313 ÷ 12). Ang limang araw na paid leave sa June ay hindi nagpababa ng sahod ng buwan na iyon. Ang sampung araw na unpaid leave sa September ay nagbawas ng ₱7,550 (10 x ₱755), kaya ₱12,142.92 lang ang basic salary ng buwang iyon. Ang isang araw na unpaid sa November ay nagpababa nito sa ₱18,937.92. Ang total ng taon ay ₱228,010.04, at ₱228,010.04 ÷ 12 = ₱19,000.84.
              </p>

              <h3 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#111827", marginTop: "1.5rem", marginBottom: "0.5rem" }}>Nag-resign: pro-rated pa rin ito</h3>
              <p style={{ marginBottom: "2.5rem" }}>
                Ang empleyadong nag-resign o natanggal bago maibigay ang 13th month pay ay may karapatan pa rin sa pro-rated na halaga para sa panahong nagtrabaho siya. Sa halimbawa ng DOLE, ₱177,236.28 ang kinita mula January hanggang September, kaya ₱177,236.28 ÷ 12 = ₱14,769.69. Kasama ito sa final pay, na dapat ibigay sa loob ng 30 araw mula sa paghihiwalay ayon sa DOLE Labor Advisory No. 06-20. Para sa buong listahan ng final pay, basahin ang{" "}
                <Link href="/blog/final-pay-computation-philippines" style={link}>gabay sa final pay computation</Link>.
              </p>

              {/* H2: Who is covered */}
              <h2 style={h2}>Sino ang Makakakuha at Sino ang Hindi</h2>
              <p style={{ marginBottom: "1rem" }}>
                Ayon sa DOLE, ang 13th month pay ay para sa lahat ng rank-and-file na empleyado ng pribadong sektor na nakapagtrabaho ng hindi bababa sa isang buwan sa taon, anuman ang posisyon, estado ng trabaho o paraan ng pagbabayad ng sahod. Kasama rito ang probationary, contractual, project-based at seasonal, pati ang piece-rate at ang may fixed wage plus commission. Ang kasambahay ay may karapatan din sa ilalim ng RA 10361.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Karaniwang hindi sakop ng PD 851 ang mga managerial employee at ang mga empleyado ng gobyerno, na may sariling alituntunin. Kung ang kontrata o patakaran ng kumpanya ay nagbibigay ng katumbas na benepisyo sa managerial staff, galing iyon sa kontrata at hindi sa PD 851. Para sa mga probationary, tingnan din ang{" "}
                <Link href="/blog/probationary-to-regular-employee-philippines" style={link}>gabay sa probationary hanggang regular</Link>.
              </p>

              {/* H2: Deadline */}
              <h2 style={h2}>Kailan Dapat Bayad ang 13th Month Pay</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Ano</th>
                      <th style={{ ...th, textAlign: "left" }}>Petsa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { a: "Deadline ng bayad sa lahat ng covered na empleyado", d: "Bago o sa Thursday, December 24, 2026" },
                      { a: "Puwedeng hatiin", d: "Kalahati bago magbukas ang school year, ang balanse bago o sa December 24" },
                      { a: "Nag-resign o natanggal", d: "Kasama sa final pay, sa loob ng 30 araw mula sa paghihiwalay" },
                      { a: "Report ng employer sa DOLE", d: "Hindi lalampas ng Friday, January 15, 2027" },
                    ].map((row, i) => (
                      <tr key={row.a} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.a}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                Sinabi ng DOLE sa Labor Advisory No. 21 na walang tatanggaping request para sa exemption o deferment ng bayad. Ang December 24, 2026 ay special non-working day sa ilalim ng Proclamation No. 1006, kaya mas ligtas para sa mga employer na i-release ang bayad sa December 23. Ang buong detalye ng report ay nasa aming gabay sa{" "}
                <Link href="/blog/13th-month-pay-report-dole-philippines-2027" style={link}>13th month pay report sa DOLE</Link>.
              </p>

              {/* H2: Tax */}
              <h2 style={h2}>Buwis ba ang 13th Month Pay?</h2>
              <p style={{ marginBottom: "2.5rem" }}>
                Tax-free ang 13th month pay at iba pang benepisyo hanggang ₱90,000 sa isang taon sa ilalim ng Section 32(B)(7)(e) ng NIRC. Ang sobra sa ₱90,000 ay isasama sa taxable income. Para sa iba pang taon-end na deadline ng empleyado at employer, tingnan ang{" "}
                <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" style={link}>Q4 compliance countdown</Link>.
              </p>

              {/* H2: Not paid */}
              <h2 style={h2}>Paano Kung Hindi Ka Binayaran o Kulang ang Natanggap</h2>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Kunin ang payslip o payroll breakdown at ikumpara sa formula sa itaas: kabuuang basic salary na kinita ÷ 12.</li>
                <li style={{ marginBottom: "0.5rem" }}>Magtanong sa HR o payroll nang nakasulat at itanong kung paano nila kinuwenta. Maaaring may kasama o kulang na buwan, o may unpaid leave na hindi mo napansin.</li>
                <li style={{ marginBottom: "0.5rem" }}>Kung hindi pa rin naaayos, maaari kang magsampa ng request for assistance sa DOLE sa pamamagitan ng Single Entry Approach (SEnA), na libre.</li>
              </ol>
              <p style={{ marginBottom: "2.5rem" }}>
                Ito ay pangkalahatang gabay at hindi legal advice. Para sa partikular na kaso, kumonsulta sa DOLE field office o sa isang labor lawyer.
              </p>

              {/* H2: For HR */}
              <h2 style={h2}>Para sa HR at Payroll: Ihanda ang Numbers Ngayon</h2>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>Kunin ang total na basic salary na kinita ng bawat empleyado mula sa payroll ng taon, kasama ang mga nag-resign, at hatiin sa 12.</li>
                <li style={{ marginBottom: "0.5rem" }}>Ihiwalay ang overtime, night differential, holiday pay at allowance na hindi bahagi ng basic salary.</li>
                <li style={{ marginBottom: "0.5rem" }}>I-release ang bayad sa Wednesday, December 23, 2026 at itago ang proof of payment.</li>
                <li style={{ marginBottom: "0.5rem" }}>Gamitin ang parehong payroll run para sa DOLE report na due sa January 15, 2027.</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                Kung may dagdag ang kumpanya mo sa minimum, halimbawa dahil sa kontrata o CBA, ang mas mataas na halaga ang masusunod.
              </p>

              {/* YAHSHUA CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA HRIS comes with YAHSHUA One Payroll.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Book a free demo and ask how your payroll team can compute 13th month pay from the salary actually earned, including resigned employees, and what totals it can export for the DOLE report.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles payroll compliance <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Mga Madalas Itanong</h2>
              {thirteenthMonthTaglishFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === thirteenthMonthTaglishFaqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://www.pna.gov.ph/article/dole-clarifies-13th-month-pay-rules-ensures-workers-receive-rightful-benefits" target="_blank" rel="noopener noreferrer">Philippine News Agency on Labor Advisory No. 21, Series of 2026</a>;{" "}
                  <a href="https://pmap.org.ph/circular-no-2026-075-labor-advisory-no-21-series-of-2026-guidelines-on-the-payment-of-thirteenth-month-pay/" target="_blank" rel="noopener noreferrer">PMAP Circular No. 2026-075</a>;{" "}
                  <a href="https://peopleshr.com/news/13th-month-pay-2026-dole-labor-advisory-21/" target="_blank" rel="noopener noreferrer">PeoplesHR on Labor Advisory No. 21</a>;{" "}
                  <a href="https://www.ajalaw.ph/year-end-employment-obligations-philippines" target="_blank" rel="noopener noreferrer">AJA Law on year-end employment obligations</a>;{" "}
                  <a href="https://www.pep.ph/pepalerts/fyi/162252/paano-mag-compute-ng-13th-month-pay-a4888-20211129" target="_blank" rel="noopener noreferrer">PEP.ph, Paano mag-compute ng 13th month pay</a>;{" "}
                  <a href="https://lawphil.net/executive/proc/proc2025/proc_1006_2025.html" target="_blank" rel="noopener noreferrer">Proclamation No. 1006</a>. Verified December 14, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/13th-month-pay-computation-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    13th Month Pay Computation 2026: Formula and Calculator →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/13th-month-pay-report-dole-philippines-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    13th Month Pay Report to DOLE: The January 15, 2027 Deadline and How to File It →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/final-pay-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Final Pay Computation for Resigned Employees →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-payroll-compliance-calendar-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Payroll Compliance Calendar 2027: Every Employer Deadline →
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
              Ihanda ang year-end payroll bago ang December 24.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Book a free demo and ask how YAHSHUA HRIS and Payroll supports your 13th month pay run.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=13th_month_taglish"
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

export default ThirteenthMonthTaglishArticle;
