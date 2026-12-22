import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { holidayPayFaqs } from '@/lib/blogFaqs';

const HolidayPayComputationArticle = () => {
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
                DOLE Compliance
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-6" style={{ lineHeight: "1.25" }}>
                Philippine Holiday Pay Computation: A Complete Employer Guide
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                DOLE is clear on holiday pay rules — and non-compliance is treated as a wage violation, not an oversight. This guide covers the correct pay rates for regular and special holidays, common computation mistakes, and what employers need to handle before the next payroll closes.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "1.5rem" }}>
                <span>By YAHSHUA HRIS Team</span>
                <span>·</span>
                <span>Updated December 1, 2026</span>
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
                src="/blog/philippine-holiday-pay.png"
                alt="Philippine Holiday Pay Computation: A Complete Employer Guide"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 1, 2026.</strong> The December 2026 dates come from Proclamation No. 1006, series of 2025, and the pay rules from DOLE Labor Advisory No. 12, series of 2025. DOLE also issues a labor advisory for each month&apos;s holidays, so check dole.gov.ph before you close the December payroll.
                </p>
              </div>

              {/* Definition block — AEO: self-contained answer */}
              <div style={{ background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "2.5rem" }}>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>What is holiday pay in the Philippines?</strong> Holiday pay is a mandatory benefit under the Philippine Labor Code requiring employers to compensate employees at a premium rate on declared regular and special non-working holidays. Rates vary depending on the holiday type and whether the employee works or not. Non-compliance is treated as a wage violation by DOLE.
                </p>
              </div>

              <p style={{ fontSize: "1.125rem", color: "#374151", marginBottom: "2rem" }}>
                Under Articles 93 and 94 of the Philippine Labor Code, every covered rank-and-file employee is entitled to holiday pay on regular and special non-working holidays. The rates differ by holiday type and by whether the employee worked. Getting the multiplier wrong — even by one employee, one holiday — constitutes a wage violation that DOLE can assess back pay on with no statute of limitations waiver.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                This guide covers the correct rates under the Labor Code, the most common employer computation mistakes, and what compliance looks like under DOLE&apos;s 2026 inspection posture. The December 2026 calendar, with what each day pays, is below the rate tables.
              </p>

              {/* H2 */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                Regular Holidays vs Special Non-Working Holidays: The Difference That Changes the Rate
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                The Philippine Labor Code distinguishes between two types of public holidays, and the computation rules are different for each.
              </p>
              <p style={{ marginBottom: "1rem" }}>
                <strong style={{ color: "#111827" }}>Regular holidays</strong> include Independence Day (June 12), Rizal Day, Christmas Day, New Year&apos;s Day, Araw ng Kagitingan, Labor Day, National Heroes Day, Bonifacio Day, and Eid al-Fitr and Eid al-Adha (when proclaimed). Employees are entitled to pay even if they do not work.
              </p>
              <p style={{ marginBottom: "2rem" }}>
                <strong style={{ color: "#111827" }}>Special non-working holidays</strong> follow a "no work, no pay" principle — employees receive no compensation if they do not report, unless the employer has a more favorable policy.
              </p>

              {/* H2 */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                Holiday Pay Rates: The Complete Computation Table
              </h2>
              <p style={{ marginBottom: "1.5rem" }}>
                The following rates apply to rank-and-file employees under the Philippine Labor Code. &quot;Daily rate&quot; refers to the employee&apos;s regular daily basic pay.
              </p>

              {/* Regular holiday table */}
              <p style={{ fontWeight: "700", color: "#111827", marginBottom: "0.75rem" }}>Regular Holidays</p>
              <div style={{ overflowX: "auto", marginBottom: "2rem" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Scenario</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Pay Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { scenario: "Employee does NOT work", rate: "100% of daily rate (paid holiday), if the employee worked or was on paid leave the day before" },
                      { scenario: "Employee WORKS on the holiday", rate: "200% of daily rate (basic pay + 100% premium)" },
                      { scenario: "Employee works on rest day that falls on a regular holiday", rate: "260% of daily rate" },
                      { scenario: "Employee works overtime on a regular holiday", rate: "Hourly rate x 200% x 130% for each overtime hour (260% of the hourly rate)" },
                      { scenario: "Two regular holidays fall on the same date (double holiday)", rate: "300% of daily rate" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.scenario}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "hsl(var(--lp-primary))", fontWeight: "600" }}>{row.rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Special non-working holiday table */}
              <p style={{ fontWeight: "700", color: "#111827", marginBottom: "0.75rem" }}>Special Non-Working Holidays</p>
              <div style={{ overflowX: "auto", marginBottom: "2.5rem" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Scenario</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Pay Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { scenario: "Employee does NOT work", rate: "No pay (no work, no pay rule applies)" },
                      { scenario: "Employee WORKS on the special holiday", rate: "130% of daily rate" },
                      { scenario: "Employee works on rest day that falls on a special holiday", rate: "150% of daily rate" },
                      { scenario: "Employee works overtime on a special holiday", rate: "Hourly rate x 130% x 130% for each overtime hour (169% of the hourly rate)" },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.scenario}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "hsl(var(--lp-primary))", fontWeight: "600" }}>{row.rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* H2: December 2026 */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                December 2026 Holidays: What Each Day Pays
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                Five days in December 2026 are holidays under Proclamation No. 1006, series of 2025: two regular holidays and three special non-working days. That difference decides whether an employee who stays home is paid. DOLE Labor Advisory No. 12, series of 2025, sets the pay rules for all five.
              </p>
              <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Date</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Holiday</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Type</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>If not worked</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>If worked (first 8 hours)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { d: "Dec 8", day: "Tuesday", h: "Feast of the Immaculate Conception of Mary", t: "Special non-working", n: "No pay, unless company policy, practice or CBA grants it", w: "130% of daily rate" },
                      { d: "Dec 24", day: "Thursday", h: "Christmas Eve", t: "Special non-working (additional day)", n: "No pay, unless company policy, practice or CBA grants it", w: "130% of daily rate" },
                      { d: "Dec 25", day: "Friday", h: "Christmas Day", t: "Regular holiday", n: "100% of daily rate, if the day before was worked or on paid leave", w: "200% of daily rate" },
                      { d: "Dec 30", day: "Wednesday", h: "Rizal Day", t: "Regular holiday", n: "100% of daily rate, if the day before was worked or on paid leave", w: "200% of daily rate" },
                      { d: "Dec 31", day: "Thursday", h: "Last Day of the Year", t: "Special non-working", n: "No pay, unless company policy, practice or CBA grants it", w: "130% of daily rate" },
                    ].map((row, i) => (
                      <tr key={row.d} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500", whiteSpace: "nowrap" }}>{row.d} ({row.day})</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.h}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.t}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.n}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "hsl(var(--lp-primary))", fontWeight: "600" }}>{row.w}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Christmas Eve and the Last Day of the Year are special non-working days, not regular holidays. &quot;No work, no pay&quot; applies to them unless your company policy, practice or collective bargaining agreement grants pay. Christmas Day and Rizal Day are the two December holidays that are paid even when the employee does not work.
              </p>
              <p style={{ marginBottom: "2rem" }}>
                The paid-if-unworked rule on a regular holiday has a condition: the employee must have worked or been on paid leave on the workday immediately before it. For Christmas Day, the day before is December 24. If your establishment is closed on December 24, or it is the employee&apos;s rest day, the advisory looks at the day the employee worked or was on paid leave before that. For Rizal Day, the day before is Tuesday, December 29.
              </p>

              <p style={{ fontWeight: "700", color: "#111827", marginBottom: "0.75rem" }}>Worked example: a daily rate of ₱755</p>
              <p style={{ marginBottom: "1rem" }}>
                ₱755 is the current{" "}
                <Link href="/blog/ncr-minimum-wage-2026" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>NCR minimum wage for non-agriculture workers</Link>{" "}
                under Wage Order NCR-28, so it makes a convenient daily rate. The hourly rate is 755 divided by 8, or ₱94.375.
              </p>
              <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Scenario</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Computation</th>
                      <th style={{ textAlign: "left", padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" }}>Pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Does not work on Dec 25 or Dec 30 (condition met)", c: "755 x 100%", p: "₱755.00" },
                      { s: "Works Dec 25 or Dec 30, first 8 hours", c: "755 x 200%", p: "₱1,510.00" },
                      { s: "Works a regular holiday that is also the rest day", c: "755 x 200% x 130%", p: "₱1,963.00" },
                      { s: "Each overtime hour on a regular holiday", c: "(755 / 8) x 200% x 130%", p: "₱245.38" },
                      { s: "Does not work Dec 8, 24 or 31", c: "No work, no pay", p: "₱0.00" },
                      { s: "Works Dec 8, 24 or 31, first 8 hours", c: "755 x 130%", p: "₱981.50" },
                      { s: "Works a special day that is also the rest day", c: "755 x 150%", p: "₱1,132.50" },
                      { s: "Each overtime hour on a special day", c: "(755 / 8) x 130% x 130%", p: "₱159.49" },
                    ].map((row, i) => (
                      <tr key={row.s} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.c}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "hsl(var(--lp-primary))", fontWeight: "600" }}>{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                Add night differential or premium pay on top where they apply, as in our{" "}
                <Link href="/blog/night-differential-holiday-pay-philippines" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>night differential and holiday stacking guide</Link>. December 24 is also the deadline for{" "}
                <Link href="/blog/13th-month-pay-computation-philippines-2026" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>13th month pay</Link>, so the same payroll week carries both. For the 2027 list, including six holidays that fall on a Saturday, see our <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>Philippine holidays 2027 guide</Link>.
              </p>

              {/* H2 */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                Most Common Holiday Pay Mistakes Philippine Employers Make
              </h2>

              <p style={{ marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" }}>
                <strong style={{ color: "#111827" }}>Mistake 1: Not paying non-working employees on regular holidays.</strong> On a regular holiday, employees who do not work are still entitled to 100% of their daily rate, as long as they worked or were on paid leave the day before. "No work, no pay" applies to special non-working holidays, not regular holidays.
              </p>

              <p style={{ marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" }}>
                <strong style={{ color: "#111827" }}>Mistake 2: Applying the wrong rate to rest day holidays.</strong> When a regular holiday falls on an employee&apos;s rest day and they work, the rate is 260% — not 200%. Many payroll processors miss this distinction.
              </p>

              <p style={{ marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" }}>
                <strong style={{ color: "#111827" }}>Mistake 3: Computing holiday pay on gross pay instead of basic daily rate.</strong> Holiday pay rates apply to the basic daily rate only — not the employee&apos;s total compensation including allowances, overtime, or premium pay.
              </p>

              <p style={{ marginBottom: "2.5rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" }}>
                <strong style={{ color: "#111827" }}>Mistake 4: Not documenting the computation for audit purposes.</strong> DOLE expects employers to maintain payroll records that show how holiday pay was computed per employee. If a labor complaint is filed, undocumented computations work against the employer.
              </p>

              {/* H2: YAKAP */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                DOLE Labor Advisory No. 10-2026: YAKAP Registration Requirements
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                On June 3, 2026, Labor Secretary Francis Tolentino signed Labor Advisory No. 10, Series of 2026, requiring all private-sector employers to facilitate worker registration under PhilHealth&apos;s Yaman ng Kalusugan Program (YAKAP). The advisory was issued under Article 5 of the Labor Code and Republic Act No. 11223 (Universal Health Care Act).
              </p>
              <p style={{ marginBottom: "1rem" }}>
                Under the advisory, employers are required to:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>Coordinate with PhilHealth to facilitate onsite YAKAP registration activities in the workplace</li>
                <li style={{ marginBottom: "0.5rem" }}>Assist workers with online registration through the eGov app and the PhilHealth Member Portal</li>
                <li style={{ marginBottom: "0.5rem" }}>Grant reasonable time off or excused absences to employees registering at PhilHealth offices or attending first-patient consultations at YAKAP clinics</li>
              </ul>
              <p style={{ marginBottom: "2rem" }}>
                Excused absences under the advisory are subject to existing company policies, and employees are expected to give prior notice. DOLE regional offices have been directed to integrate YAKAP compliance into standard labor inspections — meaning inspectors will check for this alongside standard labor standards during visits.
              </p>

              {/* H2 */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" }}>
                What Non-Compliance with Holiday Pay Actually Costs
              </h2>
              <p style={{ marginBottom: "1rem" }}>
                Under Articles 128 and 129 of the Labor Code, failure to pay correct holiday pay is treated as a wage violation. The consequences are:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Full back pay</strong> for the underpaid amount, covering all affected employees and all underpaid periods</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Attorney&apos;s fees</strong> equal to 10% of the total recovered wages, awarded to the employee</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>DOLE compliance orders</strong> requiring the employer to correct and document the violation</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Work stoppage orders</strong> in cases where non-compliance is found to jeopardize worker safety — during which the employer must continue paying wages</li>
              </ul>
              <p style={{ marginBottom: "2rem" }}>
                Employees can file money claims directly with DOLE or the National Labor Relations Commission (NLRC). DOLE labor inspections actively pull payroll records to verify holiday pay computations. With YAKAP advocacy now integrated into inspection visits, employers should expect more frequent touchpoints with regional labor offices in 2026.
              </p>

              <p style={{ marginBottom: "2rem", padding: "1rem 1.25rem", background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "8px", fontSize: "0.95rem" }}>
                Running night shifts, multiple branches, or 24/7 operations? The rates above assume a single daytime shift. See our companion guide on{" "}
                <Link href="/blog/night-differential-holiday-pay-philippines" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>
                  night differential and holiday pay stacking
                </Link>{" "}
                for the exact math when night shifts, rest days, and overtime overlap with a holiday. For overtime on an ordinary rest day with no holiday, see our{" "}
                <Link href="/blog/rest-day-overtime-rdot-computation-philippines" style={{ color: "hsl(var(--lp-primary))", fontWeight: 600 }}>RDOT computation guide</Link>.
              </p>

              {/* YAHSHUA CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  Ask how YAHSHUA One Payroll handles holiday pay.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask how it applies regular holiday, special holiday, and rest day multipliers based on each employee&apos;s attendance and schedule.
                </p>
                <a href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=web&utm_campaign=hris_2026" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  Book a free demo <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* FAQ — AEO structured Q&A */}
              <h2 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1.5rem" }}>
                Frequently Asked Questions
              </h2>

              {holidayPayFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === holidayPayFaqs.length - 1 ? "3rem" : "2rem" }}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#111827", marginBottom: "0.5rem" }}>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}

              {/* Author / Last updated */}
              <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "2rem", marginTop: "2rem" }}>
                <p style={{ color: "#9ca3af", fontSize: "0.85rem" }}>
                  Written by <strong style={{ color: "#6b7280" }}>YAHSHUA HRIS Team</strong> · Last updated December 2026
                </p>
                <p style={{ color: "#d1d5db", fontSize: "0.8rem", marginTop: "0.5rem" }}>
                  Sources: <a href="https://bwc.dole.gov.ph/wp-content/uploads/2025/10/Labor-Advisory-No.-12-25-Payment-of-Wages-for-the-Regular-Holidays-Special-Non-Working-Days-and-Special-Working-Day-for-the-Year-2026-1.pdf" target="_blank" rel="noopener noreferrer">DOLE Labor Advisory No. 12, series of 2025</a>; <a href="https://lawphil.net/executive/proc/proc2025/proc_1006_2025.html" target="_blank" rel="noopener noreferrer">Proclamation No. 1006, series of 2025</a>. Verified December 1, 2026. This article reflects the Philippine Labor Code and current DOLE advisories. For legal advice specific to your workplace, consult a licensed labor law practitioner or your DOLE regional office.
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
                  <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holidays 2027: Every Regular and Special Day, and What Each One Pays →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/dole-compliance-requirements-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    DOLE Compliance Requirements for Philippine Employers →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Your Q4 Compliance Countdown →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/ncr-minimum-wage-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    NCR Minimum Wage 2026: Wage Order NCR-28 and the ₱755 Rate →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/rest-day-overtime-rdot-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    RDOT Computation: Rest Day Overtime Rate and Examples →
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
              Ask how payroll applies the right holiday multiplier.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask how it handles holiday pay rates (130%, 150%, 200%, 260%) based on each employee&apos;s attendance and work schedule.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=holiday_pay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl text-white transition-all hover:gap-3"
              style={{ background: "hsl(38, 92%, 45%)" }}
            >
              See how payroll works in YAHSHUA <ArrowRight className="w-4 h-4" />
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

export default HolidayPayComputationArticle;
