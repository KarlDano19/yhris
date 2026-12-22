import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { thirteenthMonthReportFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;

const ThirteenthMonthReportArticle = () => {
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
                13th Month Pay Report to DOLE: The January 15, 2027 Deadline and How to File It
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Paying 13th month pay by December 24, 2026 is only the first step. DOLE also requires a report of compliance, filed on the DOLE Online Compliance Portal at reports.dole.gov.ph not later than Friday, January 15, 2027. DOLE Labor Advisory No. 21, Series of 2026, restates both deadlines and says no exemption or deferment will be accepted. We found no fixed fine for the report itself, but a missing report can bring a labor inspection.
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
              src="/blog/13th-month-pay-report-dole-philippines-2027.png"
              alt="13th month pay report to DOLE: the January 15, 2027 deadline for Philippine employers"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 2, 2026.</strong> The 2027 dates come from Labor Advisory No. 21, Series of 2026, as reported by the Philippine News Agency, the Philippine Daily Inquirer, the Daily Tribune and PMAP. We could not open the advisory PDF itself, so the list of report contents is DOLE&apos;s 2025 advisory (Labor Advisory No. 16, Series of 2025) as reproduced by Grant Thornton, which PeoplesHR also lists for 2026. Check dole.gov.ph and the portal before you file.
                </p>
              </div>

              {/* H2: Two deadlines */}
              <h2 style={h2}>The Two Deadlines: Pay First, Then Report</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Step</th>
                      <th style={{ ...th, textAlign: "left" }}>Deadline</th>
                      <th style={{ ...th, textAlign: "left" }}>Plan for</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Pay 13th month pay to every covered employee", d: "On or before Thursday, December 24, 2026", p: "Wednesday, December 23, 2026" },
                      { s: "File the report of compliance on reports.dole.gov.ph", d: "Not later than Friday, January 15, 2027", p: "The week of January 4 to 8, 2027" },
                    ].map((row, i) => (
                      <tr key={row.s} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.d}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                Filing the report does not replace paying, and paying does not replace filing. DOLE said in its 2025 reminder that all employers must submit their compliance reports.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                December 24, 2026 is a special non-working day under Proclamation No. 1006, so release the pay on December 23 instead of relying on a bank or payroll run on the holiday itself. The Plan for column is our own advice, not a DOLE rule. For what the other December days pay, see our{" "}
                <Link href="/blog/philippine-holiday-pay-computation-guide" style={link}>holiday pay guide</Link>.
              </p>

              {/* H2: Who files */}
              <h2 style={h2}>Who Has to File</h2>
              <p style={{ marginBottom: "1rem" }}>
                DOLE&apos;s reminder says all employers are required to submit the report. The benefit itself covers rank-and-file employees in the private sector who worked at least one month in the year, whatever their position, employment status or way of being paid. That includes piece-rate workers, employees on a fixed wage plus commission, employees with more than one employer, and employees who resigned or were terminated and are owed a prorated amount.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                If you have no rank-and-file employees, or you believe an exclusion under Presidential Decree No. 851 applies to you, do not assume you are exempt from the report. DOLE&apos;s advisory says it will not accept requests for exemption or deferment of the payment, so ask your DOLE field office in writing before you skip it. For the amounts, see our{" "}
                <Link href="/blog/13th-month-pay-computation-philippines-2026" style={link}>13th month pay guide</Link>.
              </p>

              {/* H2: What goes in */}
              <h2 style={h2}>What the Report Contains</h2>
              <p style={{ marginBottom: "1rem" }}>
                The report has to follow substantially this list from DOLE&apos;s advisory:
              </p>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Name of establishment</li>
                <li style={{ marginBottom: "0.5rem" }}>Address</li>
                <li style={{ marginBottom: "0.5rem" }}>Principal product or business</li>
                <li style={{ marginBottom: "0.5rem" }}>Total employment</li>
                <li style={{ marginBottom: "0.5rem" }}>Total number of workers benefitted</li>
                <li style={{ marginBottom: "0.5rem" }}>Amount granted per employee</li>
                <li style={{ marginBottom: "0.5rem" }}>Total amount of benefits granted</li>
                <li style={{ marginBottom: "0.5rem" }}>Name, position and telephone number of the person giving the information</li>
              </ol>
              <p style={{ marginBottom: "1rem" }}>
                Items 4 to 7 come straight from payroll. As an illustration, here is how the fields fill in using the four employees in DOLE&apos;s own 2026 worked examples:
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Employee in DOLE&apos;s example</th>
                      <th style={{ ...th, textAlign: "left" }}>Basis</th>
                      <th style={{ ...th, textAlign: "left" }}>13th month pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { e: "Regular employee", b: "₱228,010.04 basic salary ÷ 12", p: "₱19,000.84" },
                      { e: "Piece-rate worker", b: "₱120,000.00 output earnings ÷ 12", p: "₱10,000.00" },
                      { e: "Fixed wage plus commission", b: "₱235,560.04 fixed wage ÷ 12 (commission left out)", p: "₱19,630.00" },
                      { e: "Employee who resigned in September", b: "₱177,236.28 basic salary ÷ 12", p: "₱14,769.69" },
                    ].map((row, i) => (
                      <tr key={row.e} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.e}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.b}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                For a company with only these four employees, total employment would be 4, workers benefitted 4, and the total amount granted ₱63,400.53. That total is our arithmetic on DOLE&apos;s figures, not a number DOLE publishes. Take your real figures from the same payroll run that paid the benefit, so the report and your payroll records agree line for line.
              </p>

              {/* H2: How to file */}
              <h2 style={h2}>How to File on the DOLE Online Compliance Portal</h2>
              <p style={{ marginBottom: "1rem" }}>
                The portal at reports.dole.gov.ph was formerly called the DOLE Establishment Report System. According to the filing guides from Sprout and First Circle, the steps are:
              </p>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Register an employer account with your business name as registered with the SEC or DTI, company TIN, SSS number, business address and the contact details of the HR or admin officer who files. Confirm the account from the email the portal sends.</li>
                <li style={{ marginBottom: "0.5rem" }}>Log in and open your submission dashboard, which lists the reports your establishment has to file.</li>
                <li style={{ marginBottom: "0.5rem" }}>Choose the 13th Month Pay Compliance Report and fill in the establishment details and payout figures.</li>
                <li style={{ marginBottom: "0.5rem" }}>Upload any supporting file the form asks for, in the format and naming the portal specifies.</li>
                <li style={{ marginBottom: "0.5rem" }}>Review, submit, and save the confirmation number the portal gives you. It is your proof of filing.</li>
              </ol>
              <p style={{ marginBottom: "2.5rem" }}>
                Both guides warn that commas in the company name or address fields commonly cause submission errors. The portal&apos;s screens can change between years, so confirm the current form on reports.dole.gov.ph. Do not leave account registration for January 14: set the account up, and test your login, in December.
              </p>

              {/* H2: Penalty */}
              <h2 style={h2}>What Happens If You Do Not File</h2>
              <p style={{ marginBottom: "1rem" }}>
                We found no DOLE issuance that sets a fixed fine for missing the report. One law-firm article puts a fine of ₱1,000 to ₱5,000 on it without naming a source, so we do not repeat that figure. Another, from Respicio and Co., says no standalone fine is widely cited in PD 851 and treats non-submission as an administrative compliance problem.
              </p>
              <p style={{ marginBottom: "1rem" }}>
                The practical risk is inspection. DOLE says compliance with the 13th month pay rule is monitored by the Regional, Field or Provincial Office that covers your workplace, under Department Order No. 238, Series of 2023. Under that order an inspector examines your employment records for the last three years, and the records an employer must present include proof of payment of 13th month pay. The employer then has 20 days to correct violations noted in the Notice of Inspection Results.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                If the inspection finds unpaid or underpaid 13th month pay, a Compliance Order lists the unpaid amounts per employee and can include the penalty of double indemnity for unpaid wages. That is the real cost: a missing report does not create the liability, but it can bring DOLE to look at whether the payment was made.
              </p>

              {/* H2: Checklist */}
              <h2 style={h2}>Checklist from Payday to January 15</h2>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "2rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Create or test your reports.dole.gov.ph login now, in December.</li>
                <li style={{ marginBottom: "0.5rem" }}>Compute 13th month pay from basic salary earned, including prorated amounts for leavers.</li>
                <li style={{ marginBottom: "0.5rem" }}>Release the pay by Wednesday, December 23, and keep proof of payment.</li>
                <li style={{ marginBottom: "0.5rem" }}>Export total employment, workers benefitted, the amount per employee and the total from the same payroll run.</li>
                <li style={{ marginBottom: "0.5rem" }}>File the report in the week of January 4 to 8 and save the confirmation number.</li>
                <li style={{ marginBottom: "0.5rem" }}>Keep the report, the payroll run and the proof of payment together for at least three years.</li>
              </ol>
              <p style={{ marginBottom: "2.5rem" }}>
                January has other deadlines at the same time. See the{" "}
                <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" style={link}>Q4 compliance countdown</Link>, the{" "}
                <Link href="/blog/bir-form-2316-philippines-2026" style={link}>BIR Form 2316 guide</Link> and the{" "}
                <Link href="/blog/dole-osh-reports-deadlines-wair-aedr-amr" style={link}>DOLE safety report deadlines</Link>.
              </p>

              {/* YAHSHUA CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA HRIS comes with YAHSHUA One Payroll and a guided DOLE Module.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Book a free demo and ask which DOLE reports the module covers and what payroll totals your team can export for the 13th month pay report.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles DOLE compliance <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {thirteenthMonthReportFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === thirteenthMonthReportFaqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://newsinfo.inquirer.net/2339128/dole-issues-13th-month-pay-guidelines-to-employers" target="_blank" rel="noopener noreferrer">Philippine Daily Inquirer</a>;{" "}
                  <a href="https://pmap.org.ph/circular-no-2026-075-labor-advisory-no-21-series-of-2026-guidelines-on-the-payment-of-thirteenth-month-pay/" target="_blank" rel="noopener noreferrer">PMAP Circular No. 2026-075</a>;{" "}
                  <a href="https://www.grantthornton.com.ph/technical-alerts/outsourcing-alert/2025/guidelines-on-the-payment-of-13th-month-pay/" target="_blank" rel="noopener noreferrer">Grant Thornton on Labor Advisory No. 16, Series of 2025</a>;{" "}
                  <a href="https://peopleshr.com/news/13th-month-pay-2026-dole-labor-advisory-21/" target="_blank" rel="noopener noreferrer">PeoplesHR on Labor Advisory No. 21</a>;{" "}
                  <a href="https://sprout.ph/articles/dole-online-reporting-complete-step-by-step-guide/" target="_blank" rel="noopener noreferrer">Sprout DOLE online reporting guide</a>;{" "}
                  <a href="https://www.firstcircle.ph/blog/how-to-compute-13th-month-pay-for-employers" target="_blank" rel="noopener noreferrer">First Circle guide</a>;{" "}
                  <a href="https://www.respicio.ph/commentaries/penalties-for-non-submission-of-the-13th-month-pay-report-to-dole" target="_blank" rel="noopener noreferrer">Respicio and Co. on non-submission</a>;{" "}
                  <a href="https://library.laborlaw.ph/dole-department-order-no-238-series-of-2023/" target="_blank" rel="noopener noreferrer">DOLE Department Order No. 238, Series of 2023</a>;{" "}
                  <a href="https://lawphil.net/executive/proc/proc2025/proc_1006_2025.html" target="_blank" rel="noopener noreferrer">Proclamation No. 1006</a>. Verified December 2, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/dole-compliance-requirements-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    DOLE Compliance Requirements Every Philippine Employer Must Know in 2026 →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Your Q4 Compliance Countdown →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-holiday-pay-computation-guide" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holiday Pay Computation: A Complete Employer Guide →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-payroll-compliance-calendar-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Payroll Compliance Calendar 2027: Every Employer Deadline →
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
              Get year-end payroll and DOLE reports ready before January.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Book a free demo and ask how YAHSHUA HRIS and Payroll supports your DOLE reporting.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=13th_month_report_2027"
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

export default ThirteenthMonthReportArticle;
