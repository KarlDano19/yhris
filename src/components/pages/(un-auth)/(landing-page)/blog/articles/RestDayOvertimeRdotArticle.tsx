import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import InlineDemoCta from "@/components/pages/(un-auth)/(landing-page)/blog/components/InlineDemoCta";
import { rdotFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { textAlign: "left" as const, padding: "0.6rem 0.75rem", color: "#6b7280", fontWeight: "600" };
const td = { padding: "0.6rem 0.75rem", color: "#374151", verticalAlign: "top" as const };
const box = { background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "1.25rem" } as const;
const mistake = { marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;
const exTitle = { margin: "0 0 0.5rem 0", fontWeight: 600, color: "#111827", fontSize: "0.95rem" } as const;

const Table = ({ head, rows, rightCols = [] }: { head: string[]; rows: string[][]; rightCols?: number[] }) => (
  <div style={{ overflowX: "auto", marginBottom: "1rem" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" }}>
      <thead>
        <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
          {head.map((h, j) => <th key={h} style={rightCols.includes(j) ? { ...th, textAlign: "right" } : th}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
            {r.map((c, j) => <td key={j} style={rightCols.includes(j) ? { ...td, textAlign: "right", whiteSpace: "nowrap" } : (j === 0 ? { ...td, color: "#111827", fontWeight: 500 } : td)}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const RestDayOvertimeRdotArticle = () => {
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
                RDOT Computation in the Philippines (2026): Rest Day Overtime Rate and Examples
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                RDOT, or rest day overtime, is paid at 169% of the hourly rate. Here is the formula, the rate for every kind of rest day, five worked examples at the ₱755 NCR minimum, and what changes for monthly-paid employees.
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
              src="/blog/rest-day-overtime-rdot-computation-philippines.png"
              alt="RDOT computation in the Philippines: rest day overtime rate and worked examples"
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

              {/* Direct-answer opener */}
              <p style={{ fontSize: "1.125rem", color: "#374151", marginBottom: "1.5rem", fontWeight: 500 }}>
                RDOT (rest day overtime) is pay for hours worked beyond 8 on an employee&apos;s scheduled rest day. The rate is 169% of the hourly rate: 130% for the rest day, multiplied by a further 130% for overtime. The first 8 hours on that day are paid at 130%. At the Metro Manila minimum of ₱755 a day, that is ₱122.69 an hour for the first 8 hours and ₱159.49 for each RDOT hour.
              </p>

              {/* Verification callout */}
              <div style={{ ...box, marginBottom: "2.5rem" }}>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 14, 2026.</strong> The rates and formulas come from the DOLE Handbook on Workers&apos; Statutory Monetary Benefits (2024 edition) and Labor Code Articles 87, 91, 92 and 93. The peso examples are our own arithmetic from those formulas, and we label them. This is a guide, not legal advice.
                </p>
              </div>

              {/* H2: What RDOT means */}
              <h2 style={{ ...h2, marginTop: 0 }}>What RDOT Means (and What It Does Not)</h2>
              <p style={{ marginBottom: "1rem" }}>
                RDOT is payroll shorthand, not a term in the Labor Code. Companies use it for overtime worked on a rest day, and payroll codes often pair it with RD, the pay for the first 8 hours on a rest day. The two are paid at different rates, and mixing them up is the most common rest day error:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>RD (first 8 hours on a rest day):</strong> 130% of the hourly rate. This is the rest day premium under Labor Code Article 93.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>RDOT (hours beyond 8 on a rest day):</strong> 169% of the hourly rate. This is overtime under Article 87, built on top of the rest day rate.</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                A rest day is the day the employer schedules as the employee&apos;s weekly day off. Sunday is a rest day only if it is that employee&apos;s scheduled day off, so a Sunday worked by someone whose rest day is Wednesday earns no rest day premium. For overtime on ordinary working days and holidays, see our <Link href="/blog/overtime-pay-computation-philippines" style={link}>overtime pay computation guide</Link>.
              </p>

              {/* H2: Formula */}
              <h2 style={h2}>The RDOT Formula</h2>
              <div style={box}>
                <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>RDOT pay</strong>
                </p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.95rem", color: "#111827", fontWeight: 600 }}>
                  (Daily rate ÷ 8) × 130% × 130% × RDOT hours
                </p>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#374151" }}>
                  The two 130% factors multiply: 1.30 × 1.30 = 1.69. At ₱755 a day, the hourly rate is ₱94.375, so 2 hours of RDOT is ₱94.375 × 1.69 × 2 = ₱318.99.
                </p>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                The DOLE handbook writes the overtime formula as the hourly rate × 130% × 130% × the number of overtime hours for a rest day. It does not add the two 130% rates, which would give 160%. The RDOT is separate from the 130% of the daily rate for the first 8 hours, which is paid in addition.
              </p>

              {/* H2: Rates by type of rest day */}
              <h2 style={h2}>RDOT Rate by Type of Rest Day</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                When the rest day is also a holiday, the first 8 hours are paid at the holiday-on-rest-day rate, and overtime is that rate × 130%. Hourly amounts at the ₱755 NCR minimum (₱94.375 an hour):
              </p>
              <Table
                head={["Rest day that is also...", "First 8 hours", "RDOT rate", "RDOT per hour at ₱755"]}
                rightCols={[1, 2, 3]}
                rows={[
                  ["An ordinary rest day", "130%", "169%", "₱159.49"],
                  ["A special non-working day", "150%", "195%", "₱184.03"],
                  ["A regular holiday", "260%", "338%", "₱318.99"],
                  ["Rest day, RDOT between 10 PM and 6 AM", "130%", "185.9%", "₱175.44"],
                ]}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "2.5rem" }}>
                Source: DOLE Bureau of Working Conditions, Handbook on Workers&apos; Statutory Monetary Benefits, premium pay and overtime sections. The night shift row adds the 10% night shift differential to the 169% rate (169% × 110% = 185.9%). For the first 8 hours on a holiday that is not a rest day, see our <Link href="/blog/philippine-holiday-pay-computation-guide" style={link}>holiday pay guide</Link>, and for night work see the <Link href="/blog/night-differential-holiday-pay-philippines" style={link}>night differential guide</Link>.
              </p>

              {/* Demo CTA */}
              <InlineDemoCta
                heading="Stop splitting rest day hours by hand."
                body="YAHSHUA One Payroll applies the rest day, holiday and overtime rates from each employee's attendance and approved overtime. See it in a free demo."
                campaign="rdot_computation"
              />

              {/* H2: Examples */}
              <h2 style={h2}>5 Worked RDOT Examples</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                These are our own computations from the DOLE formulas. Amounts are computed from unrounded hourly rates and rounded at the end.
              </p>

              <div style={box}>
                <p style={exTitle}>Example 1: a daily-paid employee works 10 hours on a rest day</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>A Metro Manila employee on ₱755 a day is called in on their rest day and works 10 hours: 8 regular hours and 2 RDOT hours.</p>
                <Table
                  head={["Item", "Amount"]}
                  rightCols={[1]}
                  rows={[
                    ["First 8 hours: ₱755 × 130%", "₱981.50"],
                    ["RDOT: ₱94.375 × 130% × 130% × 2 hours", "₱318.99"],
                    ["Total for the day", "₱1,300.49"],
                  ]}
                />
              </div>

              <div style={box}>
                <p style={exTitle}>Example 2: a monthly-paid employee, 5-day week (factor 261)</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>An employee earns ₱30,000 a month on a Monday-to-Friday schedule. Daily rate: ₱30,000 × 12 ÷ 261 = ₱1,379.31. Hourly rate: ₱172.41. They work 11 hours on their Saturday rest day: 8 regular hours and 3 RDOT hours. Because the 261 factor counts working days only, the rest day is not already in the salary.</p>
                <Table
                  head={["Item", "Amount"]}
                  rightCols={[1]}
                  rows={[
                    ["First 8 hours: ₱1,379.31 × 130%", "₱1,793.10"],
                    ["RDOT: ₱172.41 × 169% × 3 hours", "₱874.14"],
                    ["Total for the day", "₱2,667.24"],
                  ]}
                />
              </div>

              <div style={box}>
                <p style={exTitle}>Example 3: the same ₱30,000 salary on the 365 factor</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>If the company converts monthly pay with 365, the salary already pays every rest day, so working one adds only the premium. Daily rate: ₱30,000 × 12 ÷ 365 = ₱986.30. Hourly rate: ₱123.29. Same 11-hour day.</p>
                <Table
                  head={["Item", "Amount"]}
                  rightCols={[1]}
                  rows={[
                    ["First 8 hours, additional pay: ₱986.30 × 30%", "₱295.89"],
                    ["RDOT: ₱123.29 × 169% × 3 hours", "₱625.07"],
                    ["Additional pay for the day", "₱920.96"],
                  ]}
                />
              </div>

              <div style={box}>
                <p style={exTitle}>Example 4: a special non-working day that is also the rest day</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>The ₱755 employee works 10 hours on a special day that falls on their rest day.</p>
                <Table
                  head={["Item", "Amount"]}
                  rightCols={[1]}
                  rows={[
                    ["First 8 hours: ₱755 × 150%", "₱1,132.50"],
                    ["RDOT: ₱94.375 × 150% × 130% × 2 hours", "₱368.06"],
                    ["Total for the day", "₱1,500.56"],
                  ]}
                />
              </div>

              <div style={{ ...box, marginBottom: "2.5rem" }}>
                <p style={exTitle}>Example 5: a regular holiday that is also the rest day</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>The ₱755 employee works 10 hours on a regular holiday that falls on their rest day.</p>
                <Table
                  head={["Item", "Amount"]}
                  rightCols={[1]}
                  rows={[
                    ["First 8 hours: ₱755 × 260%", "₱1,963.00"],
                    ["RDOT: ₱94.375 × 260% × 130% × 2 hours", "₱637.98"],
                    ["Total for the day", "₱2,600.98"],
                  ]}
                />
              </div>

              {/* H2: Monthly-paid */}
              <h2 style={h2}>Monthly-Paid Employees: Is the Rest Day Already in the Salary?</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                RDOT depends on the daily rate, and the daily rate depends on the factor used to convert the monthly salary. The factor also decides whether the rest day itself is already paid. The DOLE handbook counts 365 days for monthly-paid employees who are paid on unworked rest days and holidays (293 working days, 52 rest days, 12 regular holidays and 8 special days).
              </p>
              <Table
                head={["Factor used", "Rest days in the monthly salary?", "First 8 hours on a rest day", "RDOT"]}
                rows={[
                  ["261 (5-day week) or 313 (6-day week)", "No, only working days are paid", "130% of the daily rate", "169% of the hourly rate"],
                  ["365 (every day paid)", "Yes, at 100%", "Additional 30% of the daily rate", "169% of the hourly rate"],
                ]}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "2.5rem" }}>
                Check the factor in the employment contract or on the payslip before computing. The two methods give different daily and hourly rates, so use the same factor for overtime, holiday pay and absences. Our <Link href="/blog/overtime-pay-computation-philippines" style={link}>overtime guide</Link> has the daily-rate conversion table.
              </p>

              {/* H2: Employer can require */}
              <h2 style={h2}>Can the Employer Require Rest Day Work?</h2>
              <p style={{ marginBottom: "1rem" }}>
                Generally not as ordinary scheduling. Labor Code Article 92 lets an employer require work on a rest day in specific cases:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>actual or impending emergencies such as a serious accident, fire, flood, typhoon, earthquake, epidemic or other disaster;</li>
                <li style={{ marginBottom: "0.5rem" }}>urgent work on machinery, equipment or installations to avoid serious loss;</li>
                <li style={{ marginBottom: "0.5rem" }}>abnormal pressure of work due to special circumstances;</li>
                <li style={{ marginBottom: "0.5rem" }}>prevention of loss or damage to perishable goods;</li>
                <li style={{ marginBottom: "0.5rem" }}>work that must be performed continuously, where stopping would cause irreparable loss; and</li>
                <li style={{ marginBottom: "0.5rem" }}>analogous circumstances recognized by the Secretary of Labor and Employment.</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                Outside these cases, rest day work is by agreement. Required or voluntary, hours worked on a rest day are paid at the rates above.
              </p>

              {/* H2: Mistakes */}
              <h2 style={h2}>RDOT Mistakes Payroll Teams Make</h2>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Adding instead of multiplying.</strong> 130% plus 30% is 160%. The correct RDOT rate is 130% × 130% = 169%. On the ₱755 example, the difference is ₱8.49 for every RDOT hour.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Paying 130% for every hour of the day.</strong> The 130% rate covers only the first 8 hours. Hours beyond 8 carry the overtime premium on top.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Using the 125% ordinary-day overtime rate.</strong> That rate applies on a regular working day. On a rest day the overtime is built on the rest day rate, so it is 169%.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Paying the rest day twice for monthly-paid employees.</strong> On the 365 factor, the salary already contains 100% of the rest day, and only the 30% premium is added for the first 8 hours (Example 3).
              </p>
              <p style={{ ...mistake, marginBottom: "2.5rem" }}>
                <strong style={{ color: "#111827" }}>Ignoring a holiday that lands on the rest day.</strong> The rate then moves to 195% for a special day or 338% for a regular holiday, not 169%. Check each year&apos;s calendar, such as our <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" style={link}>2027 holidays guide</Link>.
              </p>

              {/* H2: Coverage and tax */}
              <h2 style={h2}>Who Gets RDOT, and Is It Taxable?</h2>
              <p style={{ marginBottom: "2.5rem" }}>
                Rest day and overtime pay follow Labor Code Article 82: government employees, managerial employees and members of the managerial staff, field personnel, family members of the employer, domestic workers, persons in the personal service of another and workers paid by results are excluded. Coverage depends on actual duties, not job title. For minimum wage earners, overtime, holiday pay and night shift differential are exempt from income tax. For other employees, RDOT is taxable compensation and does not count toward the ₱90,000 exemption for 13th month pay and other benefits.
              </p>

              {/* CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA One Payroll is included with YAHSHUA HRIS.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Ask in a demo how rest day, holiday and overtime hours are separated and priced from attendance, using each employee&apos;s daily rate.
                </p>
                <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See what is included <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {rdotFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === rdotFaqs.length - 1 ? "3rem" : "2rem" }}>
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
                  Sources: <a href="https://lawphil.net/statutes/presdecs/pd1974/pd_442_1974.html" target="_blank" rel="noopener noreferrer">Labor Code of the Philippines</a>, Articles 82, 87, 91, 92 and 93; <a href="https://bwc.dole.gov.ph/wp-content/uploads/2024/10/Workers-Statutory-Monetary-Benefits-Handbook-2024-Edition.pdf" target="_blank" rel="noopener noreferrer">DOLE Handbook on Workers&apos; Statutory Monetary Benefits</a> (2024 edition), premium pay, overtime and equivalent monthly rate sections; Wage Order No. NCR-28; the TRAIN Law (RA 10963) on minimum wage earner exemptions. Verified December 14, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holidays 2027: Regular and Special Days and Pay Rules →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/ncr-minimum-wage-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Metro Manila Minimum Wage 2026: NCR-28 Rates →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/magkano-ang-overtime-pay-per-hour-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Magkano ang Overtime Pay Per Hour? Paano Mag-compute (₱755) →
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
              Ask how payroll prices rest day hours.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask how it applies the rest day and overtime rates for each type of day.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=rdot_computation_2026"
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

export default RestDayOvertimeRdotArticle;
