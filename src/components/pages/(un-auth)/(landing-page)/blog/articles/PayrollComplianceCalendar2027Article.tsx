import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { complianceCalendar2027Faqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;
const td = { padding: "0.75rem 1rem", color: "#374151" } as const;
const tdStrong = { padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" } as const;

// Weekdays and holidays checked against the 2027 calendar and Proclamation No. 1427, s. 2026.
const monthly = [
  { m: "January", c: "December 2026", bir: "Fri, Jan 15 (December return)", sss: "Sun, Jan 31", plan: "SSS: Fri, Jan 29" },
  { m: "February", c: "January", bir: "Wed, Feb 10", sss: "Sun, Feb 28", plan: "SSS: Fri, Feb 26" },
  { m: "March", c: "February", bir: "Wed, Mar 10", sss: "Wed, Mar 31", plan: "No change" },
  { m: "April", c: "March", bir: "Sat, Apr 10", sss: "Fri, Apr 30", plan: "BIR: Thu, Apr 8 (Fri, Apr 9 is Araw ng Kagitingan)" },
  { m: "May", c: "April", bir: "Mon, May 10", sss: "Mon, May 31", plan: "No change" },
  { m: "June", c: "May", bir: "Thu, Jun 10", sss: "Wed, Jun 30", plan: "No change" },
  { m: "July", c: "June", bir: "Sat, Jul 10", sss: "Sat, Jul 31", plan: "BIR: Fri, Jul 9. SSS: Fri, Jul 30" },
  { m: "August", c: "July", bir: "Tue, Aug 10", sss: "Tue, Aug 31", plan: "No change" },
  { m: "September", c: "August", bir: "Fri, Sep 10", sss: "Thu, Sep 30", plan: "No change" },
  { m: "October", c: "September", bir: "Sun, Oct 10", sss: "Sun, Oct 31", plan: "BIR: Fri, Oct 8. SSS: Fri, Oct 29" },
  { m: "November", c: "October", bir: "Wed, Nov 10", sss: "Tue, Nov 30 (Bonifacio Day)", plan: "SSS: Mon, Nov 29" },
  { m: "December", c: "November", bir: "Fri, Dec 10", sss: "Fri, Dec 31 (special non-working day)", plan: "SSS: Wed, Dec 29 (Thu, Dec 30 is Rizal Day)" },
];

const january = [
  { d: "Fri, Jan 15", w: "13th month pay compliance report to DOLE at reports.dole.gov.ph", note: "DOLE Labor Advisory No. 21, s. 2026", plan: "File the week of Jan 4 to 8" },
  { d: "Fri, Jan 15", w: "BIR Form 1601-C for December 2026", note: "Manual and eBIRForms filers. eFPS filers follow their industry group schedule", plan: "File by Jan 14" },
  { d: "About Mon, Jan 25", w: "Refund any tax over-withheld after the year-end annualization", note: "RR No. 11-2018, as we read it in our annualization guide", plan: "Schedule the refund in the last December payroll" },
  { d: "Sat, Jan 30", w: "Annual Work Accident/Illness Exposure Data Report (AEDR) to DOLE", note: "Required even when no incident happened", plan: "Fri, Jan 29" },
  { d: "Sun, Jan 31", w: "BIR Form 2316 to every employee for tax year 2026", note: "Under RR No. 11-2018", plan: "Fri, Jan 29" },
  { d: "Sun, Jan 31", w: "BIR Form 1604-C and alphalist for 2026", note: "A weekend due date moves to Mon, Feb 1 under RMC No. 65-2016", plan: "Fri, Jan 29" },
  { d: "Sun, Jan 31", w: "SSS contributions for December 2026", note: "Next working day applies at SSS", plan: "Fri, Jan 29" },
];

const laterDates = [
  { d: "Sun, Feb 28", w: "Signed copies of Form 2316 to the BIR for employees under substituted filing", plan: "Fri, Feb 26" },
  { d: "Wed, Mar 31", w: "Annual Medical Report (AMR) to DOLE", plan: "Tue, Mar 30" },
  { d: "Fri, Dec 24", w: "13th month pay for 2027, a special non-working day", plan: "Thu, Dec 23" },
];

const PayrollComplianceCalendar2027Article = () => {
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
                Statutory Compliance
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-gray-900 mb-6" style={{ lineHeight: "1.25" }}>
                Philippine Payroll Compliance Calendar 2027: Every Employer Deadline, Month by Month
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Most 2027 deadlines repeat every month: BIR 1601-C on the 10th, SSS on the last day, PhilHealth and Pag-IBIG in a window. What changes is the weekday. Six of the 12 SSS dates and three of the 1601-C dates land on a weekend or a holiday, and January 2027 stacks seven deadlines into 17 days. Here is the full calendar, with the day we suggest you actually pay.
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
              src="/blog/philippine-payroll-compliance-calendar-2027.png"
              alt="Philippine payroll compliance calendar 2027: employer deadlines month by month"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 9, 2026.</strong> Agency rules come from the SSS, PhilHealth and BIR pages listed at the bottom. Weekdays and holidays are checked against the 2027 calendar and Proclamation No. 1427, s. 2026. The &quot;Plan for&quot; columns are our own advice, not a rule. Dates and rates change, so confirm any single date with the agency before you act on it.
                </p>
              </div>

              {/* H2: rules */}
              <h2 style={h2}>The Four Monthly Rules Behind the Calendar</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Agency</th>
                      <th style={{ ...th, textAlign: "left" }}>Monthly deadline</th>
                      <th style={{ ...th, textAlign: "left" }}>If it lands on a weekend or holiday</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { a: "BIR 1601-C", d: "The 10th of the following month. The December return is due January 15", w: "Next working day for returns and payments (RMC No. 65-2016)" },
                      { a: "SSS", d: "The last day of the month after the contribution month (SSS Circular No. 2019-012)", w: "Next working day, as SSS states" },
                      { a: "PhilHealth", d: "The 11th to 15th if your Employer Number ends in 0 to 4. The 16th to 20th if it ends in 5 to 9", w: "Next working day (PhilHealth Circular No. 1, s. 2014)" },
                      { a: "Pag-IBIG", d: "By the first letter of the employer's name: A to F on the 1st to 7th, G to N on the 5th to 11th, O to Z on the 9th to 15th (Circular No. 499)", w: "Next working day" },
                    ].map((row, i) => (
                      <tr key={row.a} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={tdStrong}>{row.a}</td>
                        <td style={td}>{row.d}</td>
                        <td style={td}>{row.w}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Each month&apos;s remittance covers the month before it. The January payment covers December 2026, the February payment covers January, and so on. PhilHealth payments go through EPRS against a Statement of Premium Account, and Pag-IBIG now runs through the eSRS portal. Our guides to the <Link href="/blog/philhealth-contribution-table-2026-philippines" style={link}>PhilHealth</Link>, <Link href="/blog/pagibig-contribution-table-2026-philippines" style={link}>Pag-IBIG</Link> and <Link href="/blog/sss-contribution-table-2026-philippines" style={link}>SSS</Link> contribution tables carry the rates.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                eFPS filers do not use the 10th. They file 1601-C on a set day from the 11th to the 15th by industry group, so check your group before you copy the BIR column below.
              </p>

              {/* H2: Month by month */}
              <h2 style={h2}>Month by Month: SSS and BIR 1601-C Dates for 2027</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Due in</th>
                      <th style={{ ...th, textAlign: "left" }}>Covers</th>
                      <th style={{ ...th, textAlign: "left" }}>BIR 1601-C</th>
                      <th style={{ ...th, textAlign: "left" }}>SSS</th>
                      <th style={{ ...th, textAlign: "left" }}>Plan for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthly.map((row, i) => (
                      <tr key={row.m} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={tdStrong}>{row.m}</td>
                        <td style={td}>{row.c}</td>
                        <td style={td}>{row.bir}</td>
                        <td style={td}>{row.sss}</td>
                        <td style={td}>{row.plan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                PhilHealth and Pag-IBIG are not in the table because their windows are the same every month. Neither window is a single date, so the advice is simple: pay before the window closes, not on its last day.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Two traps are easy to miss. In April the working day before Saturday the 10th is Araw ng Kagitingan, a regular holiday on Friday the 9th, so the real last working day is Thursday the 8th. At the end of the year, December 30 is Rizal Day and December 31 is a special non-working day, so the last working day to pay SSS is Wednesday, December 29. If you did wait for the next working day, October 31 would not roll to Monday, November 1: that day and November 2 are both special non-working days, which pushes it to Wednesday, November 3. Our <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" style={link}>2027 holidays guide</Link> lists every date and its pay rate. The two Eid holidays are proclaimed separately, so check them before you lock a month.
              </p>

              {/* H2: January */}
              <h2 style={h2}>January 2027: Seven Deadlines in 17 Days</h2>
              <p style={{ marginBottom: "1rem" }}>
                December payroll and the year-end annualization land on the same weeks as the annual filings. This is where most missed deadlines happen.
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Date</th>
                      <th style={{ ...th, textAlign: "left" }}>What is due</th>
                      <th style={{ ...th, textAlign: "left" }}>Note</th>
                      <th style={{ ...th, textAlign: "left" }}>Plan for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {january.map((row, i) => (
                      <tr key={row.w} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={tdStrong}>{row.d}</td>
                        <td style={td}>{row.w}</td>
                        <td style={td}>{row.note}</td>
                        <td style={td}>{row.plan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Four of these dates sit on the weekend of January 30 and 31, and the 1604-C, the 2316 handout and the SSS payment all depend on December payroll being final. Treat Friday, January 29 as the real deadline for all four. Some firm calendars list the 1604-C as January 31, while RMC No. 65-2016 moves a weekend date to Monday, February 1, so confirm with your accountant which one they work to. Filing on January 29 removes the question.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                For the DOLE report, see our <Link href="/blog/13th-month-pay-report-dole-philippines-2027" style={link}>13th month pay report guide</Link>. For the tax forms, see the guides to <Link href="/blog/bir-form-2316-philippines-2026" style={link}>BIR Form 2316</Link>, <Link href="/blog/bir-form-1604-c-alphalist-2026-philippines" style={link}>the 1604-C alphalist</Link> and <Link href="/blog/year-end-tax-annualization-philippines-2026" style={link}>year-end tax annualization</Link>.
              </p>

              {/* H2: Later dates */}
              <h2 style={h2}>The Other Fixed Dates in 2027</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Date</th>
                      <th style={{ ...th, textAlign: "left" }}>What is due</th>
                      <th style={{ ...th, textAlign: "left" }}>Plan for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {laterDates.map((row, i) => (
                      <tr key={row.w} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={tdStrong}>{row.d}</td>
                        <td style={td}>{row.w}</td>
                        <td style={td}>{row.plan}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                The monthly Work Accident/Illness Report and the full list of safety reports are in our <Link href="/blog/dole-osh-reports-deadlines-wair-aedr-amr" style={link}>DOLE OSH reports guide</Link>. The DOLE Annual Establishment Report on Wages has a yearly window that DOLE sets by labor advisory, so it is not a fixed date. Watch for that advisory instead of copying last year&apos;s dates.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                The 13th month deadline for 2027 pay is the same December 24 as every year under Presidential Decree No. 851. This time it is a Friday and a special non-working day, so we suggest releasing the pay on Thursday, December 23. The matching DOLE report falls in January 2028, and DOLE issues its advisory each year, so confirm the date in late 2027.
              </p>

              {/* H2: What is not fixed */}
              <h2 style={h2}>What Is Not in This Calendar</h2>
              <p style={{ marginBottom: "1rem" }}>
                We left out anything we could not verify for 2027 rather than guess. That covers regional minimum wage orders, the BIR eFPS group dates and any change to contribution rates. As of December 9, 2026 we did not find an announced change to SSS, PhilHealth or Pag-IBIG rates for 2027 in the sources we checked, so the current rates carry into January: SSS at 15% of the monthly salary credit, PhilHealth at 5% of monthly basic salary, and Pag-IBIG at 2% from each side on a ₱10,000 fund salary cap. Read each agency&apos;s circulars before the January payroll.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                A missed remittance has a cost. See the penalties for <Link href="/blog/sss-philhealth-pagibig-late-remittance-penalties" style={link}>late SSS, PhilHealth and Pag-IBIG remittance</Link> before you decide a payment can wait a day.
              </p>

              {/* H2: Our advice */}
              <h2 style={h2}>A Simple Monthly Rhythm (Our Advice)</h2>
              <p style={{ marginBottom: "1rem" }}>
                These steps are a suggestion, not a legal requirement. They work because every deadline above depends on the same thing: a closed payroll.
              </p>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "2.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Close the month&apos;s payroll before the 5th, so the contribution and withholding totals are final.</li>
                <li style={{ marginBottom: "0.5rem" }}>Pay PhilHealth and Pag-IBIG in the first half of their windows, not on the last day.</li>
                <li style={{ marginBottom: "0.5rem" }}>File 1601-C the working day before the 10th, and check whether that day is a holiday first.</li>
                <li style={{ marginBottom: "0.5rem" }}>Pay SSS in the last week of the month, and on the working day before when the last day is a weekend or holiday.</li>
                <li style={{ marginBottom: "0.5rem" }}>Put the January block on the calendar in November, with Friday, January 29 as the working deadline.</li>
              </ol>

              {/* CTA */}
              <div style={{ background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.5rem", marginBottom: "3rem" }}>
                <p style={{ fontWeight: "700", color: "#111827", marginBottom: "0.5rem" }}>Want these dates and rates handled inside payroll?</p>
                <p style={{ color: "#374151", fontSize: "0.95rem", marginBottom: "1rem" }}>
                  Book a free demo and ask how YAHSHUA HRIS and Payroll computes your SSS, PhilHealth and Pag-IBIG contributions each cutoff.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles compliance <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {complianceCalendar2027Faqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === complianceCalendar2027Faqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://www.sss.gov.ph/news-and-updates/sss-reminds-employers-members-of-payment-deadline-for-december-2021-4th-quarter-2021-contributions" target="_blank" rel="noopener noreferrer">SSS on the employer payment deadline and the next-working-day rule</a>;{" "}
                  <a href="https://www.philhealth.gov.ph/partners/employers/pay_procedures.php" target="_blank" rel="noopener noreferrer">PhilHealth payment and reporting procedures</a>;{" "}
                  <a href="https://www.philhealth.gov.ph/news/2014/sets_schedule.php" target="_blank" rel="noopener noreferrer">PhilHealth Circular No. 1, s. 2014</a>;{" "}
                  <a href="https://bir-cdn.bir.gov.ph/local/pdf/1601C%20final%20Jan%202018%20with%20DPA.pdf" target="_blank" rel="noopener noreferrer">BIR Form 1601-C filing instructions</a>;{" "}
                  <a href="https://www.pna.gov.ph/article/dole-clarifies-13th-month-pay-rules-ensures-workers-receive-rightful-benefits" target="_blank" rel="noopener noreferrer">Philippine News Agency on Labor Advisory No. 21, Series of 2026</a>. Also read: RMC No. 65-2016, RR No. 11-2018, HDMF Circular No. 499 (effective August 21, 2026) and Proclamation No. 1427, s. 2026, through our linked guides. Verified December 9, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/sss-philhealth-pagibig-deductions-by-salary-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026) →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Your Q4 Compliance Countdown →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-holidays-2027-regular-special-days-pay" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holidays 2027: Every Regular and Special Day, and What Each One Pays →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/13th-month-pay-report-dole-philippines-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    13th Month Pay Report to DOLE: The January 15, 2027 Deadline →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/bir-form-2316-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    BIR Form 2316 for 2026 Pay: Deadlines and Substituted Filing →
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
              Start 2027 with the deadlines already on your radar.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Book a free demo and ask how YAHSHUA HRIS and Payroll supports your monthly remittance routine.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=compliance_calendar_2027"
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

export default PayrollComplianceCalendar2027Article;
