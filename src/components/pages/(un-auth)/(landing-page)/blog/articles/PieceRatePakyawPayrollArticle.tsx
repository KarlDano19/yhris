import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { pieceRatePakyawFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { textAlign: "left" as const, padding: "0.6rem 0.75rem", color: "#6b7280", fontWeight: "600" };
const td = { padding: "0.6rem 0.75rem", color: "#374151", verticalAlign: "top" as const };
const box = { background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "1.25rem" } as const;
const mistake = { marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;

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
            {r.map((c, j) => {
              const style = rightCols.includes(j)
                ? { ...td, textAlign: "right" as const, whiteSpace: "nowrap" as const }
                : (j === 0 ? { ...td, color: "#111827", fontWeight: 500 } : td);
              return <td key={j} style={style}>{c}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const entitlementRows = [
  ["Minimum wage", "Yes. Output pay must reach the regional minimum for eight hours, or a proportion of it for fewer hours.", "Yes, same rule.", "DOLE Handbook; rules implementing RA 6727, Sec. 9"],
  ["Holiday pay", "Yes. Not less than the average daily earnings of the last seven actual workdays, and never below the minimum wage.", "Yes, unless the worker is also field personnel.", "DOLE Handbook 2024; David v. Macasio"],
  ["Service incentive leave", "Yes, five days after one year of service, unless field personnel or otherwise unsupervised.", "Same rule.", "Labor Code Art. 95; David v. Macasio"],
  ["13th month pay", "Yes. One-twelfth of total earnings from output in the calendar year.", "No, if paid on a task basis or a fixed amount for a specific job.", "PD 851 rules, Sec. 3(e); David v. Macasio; DOLE reminder, Nov 2026"],
  ["Overtime", "The hours-of-work rules do not apply if the output rates meet the Section 8 standards or were fixed by DOLE.", "Same rule.", "Omnibus Rules, Book III, Rule I, Sec. 2(e)"],
  ["SSS, PhilHealth, Pag-IBIG", "Required for employees, whatever the pay method.", "Required if the worker is an employee.", "The employment relationship decides"],
];

const minimumWageRows = [
  ["8 hours, 80 pieces at ₱8", "₱640.00", "₱755.00", "₱755.00 (top-up of ₱115.00)"],
  ["8 hours, 110 pieces at ₱8", "₱880.00", "₱755.00", "₱880.00"],
  ["4 hours, 45 pieces at ₱8", "₱360.00", "₱377.50", "₱377.50 (top-up of ₱17.50)"],
];

const holidayRows = [
  ["Day 1", "₱790"],
  ["Day 2", "₱810"],
  ["Day 3", "₱775"],
  ["Day 4", "₱905"],
  ["Day 5", "₱760"],
  ["Day 6", "₱855"],
  ["Day 7", "₱800"],
  ["Total", "₱5,695"],
];

const thirteenthRows = [
  ["January to March", "₱30,500"],
  ["April to June", "₱28,900"],
  ["July to September", "₱31,200"],
  ["October to December", "₱29,400"],
  ["Total earnings from output", "₱120,000"],
  ["13th month pay (₱120,000 ÷ 12)", "₱10,000"],
];

const PieceRatePakyawPayrollArticle = () => {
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
                Piece-Rate and Pakyaw Payroll in the Philippines (2026): Minimum Wage, Holiday Pay and 13th Month
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Paying by the piece or by the job does not lower what you owe. Output pay must still reach the regional minimum wage for eight hours, holiday pay is the average of the last seven actual workdays, and 13th month pay is total output earnings divided by 12. Pakyaw differs in one place: under David v. Macasio, a worker paid a fixed amount for a specific job gets holiday pay and service incentive leave (unless field personnel) but not 13th month pay.
              </p>
              <div className="flex items-center gap-4 text-sm text-gray-400" style={{ borderTop: "1px solid rgba(0,0,0,0.07)", paddingTop: "1.5rem" }}>
                <span>By YAHSHUA HRIS Team</span>
                <span>·</span>
                <span>December 2026</span>
                <span>·</span>
                <span>8 min read</span>
              </div>
            </ScrollFadeIn>
          </div>
        </section>

        {/* Featured Image */}
        <div className="lp-section-container max-w-3xl mx-auto pt-10 pb-0">
          <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: "360px" }}>
            <Image
              src="/blog/piece-rate-pakyaw-payroll-philippines.png"
              alt="Piece-rate and pakyaw payroll in the Philippines: minimum wage, holiday pay and 13th month pay"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 29, 2026</strong> against the Omnibus Rules, the DOLE Handbook (2024 edition), the rules implementing PD 851 and RA 6727, DOLE&apos;s November 2026 13th month reminder and the court decisions named below. The worked examples are our own arithmetic. How a rule applies depends on the facts, so confirm with your DOLE regional office or counsel. This is not legal advice.
                </p>
              </div>

              {/* Tagalog summary */}
              <div style={{ ...box, marginBottom: "2.5rem" }}>
                <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Sa madaling salita (in Tagalog)</strong>
                </p>
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#111827" }}>
                  Hindi dahilan ang per-piraso o pakyaw na bayad para bumaba sa minimum wage. Ang 13th month pay ng piece-rate worker ay kabuuang kinita sa isang taon na hinati sa 12. Ang holiday pay ay katumbas ng average na kita sa huling pitong araw na aktuwal na nagtrabaho.
                </p>
              </div>

              {/* H2: Difference */}
              <h2 style={{ ...h2, marginTop: 0 }}>Piece-Rate vs Pakyaw: What Is the Difference?</h2>
              <p style={{ marginBottom: "1rem" }}>
                A <strong>piece-rate</strong> worker is paid per unit of output: per piece, per dozen, per kilo. A <strong>pakyaw</strong> worker (the Omnibus Rules also say &quot;pakiao&quot; and &quot;takay&quot;) is paid one amount for a whole job, however long it takes. Both are &quot;paid by results&quot;, the term the Labor Code uses.
              </p>
              <p style={{ marginBottom: "1rem" }}>
                The difference matters mainly for 13th month pay. The pay method never decides whether someone is an employee: in <em>David v. Macasio</em> (G.R. No. 195466, July 2, 2014) a pakyaw butcher was an employee because he worked at the employer&apos;s premises on a set schedule under supervision. The test is control, covered in our <Link href="/blog/employee-vs-independent-contractor-philippines" style={link}>employee vs independent contractor guide</Link>.
              </p>

              {/* H2: Entitlements */}
              <h2 style={h2}>What Piece-Rate and Pakyaw Workers Are Entitled To</h2>
              <Table
                head={["Benefit", "Piece-rate worker", "Pakyaw or task-basis worker", "Basis"]}
                rows={entitlementRows}
              />
              <p style={{ marginBottom: "2.5rem" }}>
                &quot;Field personnel&quot; are non-agricultural employees who regularly work away from the employer&apos;s premises and whose actual hours in the field cannot be determined with reasonable certainty. A factory piece-rate worker on a set schedule is not field personnel, so the exclusion does not apply. An exemption has to fit the rule strictly, and calling a worker &quot;pakyaw&quot; does not make it fit.
              </p>

              {/* H2: Minimum wage */}
              <h2 style={h2}>How to Check the Minimum Wage on Piece-Rate Output</h2>
              <p style={{ marginBottom: "1rem" }}>
                The DOLE Handbook requires every worker paid by results to receive at least the regional minimum wage for normal working hours of up to eight a day, or a proportion of it for fewer hours. Where no DOLE-approved piece rate exists, the Supreme Court has held that the ordinary minimum wage applies (<em>Pulp and Paper, Inc. v. NLRC</em>, G.R. No. 116593, 1997). The daily test is:
              </p>
              <p style={{ ...box, fontWeight: 600, color: "#111827" }}>
                Pay due = the higher of (pieces × rate) and (minimum wage ÷ 8 × hours worked)
              </p>
              <p style={{ marginBottom: "1rem" }}>
                Example at the Metro Manila non-agriculture rate of ₱755 a day (Wage Order No. NCR-28, effective September 26, 2026), with a piece rate of ₱8:
              </p>
              <Table
                head={["Case", "Output pay", "Minimum for hours worked", "Pay due"]}
                rows={minimumWageRows}
                rightCols={[1, 2]}
              />
              <p style={{ marginBottom: "2.5rem" }}>
                Rates for other regions are in our <Link href="/blog/minimum-wage-philippines-2026-by-region" style={link}>minimum wage by region guide</Link>, and the Metro Manila rate and its ₱718 lower tier are in the <Link href="/blog/ncr-minimum-wage-2026" style={link}>NCR minimum wage guide</Link>.
              </p>

              {/* H2: Rate adjustment */}
              <h2 style={h2}>How to Adjust Piece Rates When the Minimum Wage Rises</h2>
              <p style={{ marginBottom: "1rem" }}>
                The rules implementing RA 6727 (Section 9) give the steps: divide the wage increase by the previous minimum wage to get the percentage, multiply the existing rate per piece by that percentage, and add the result to the existing rate.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Example: Metro Manila went from ₱695 to ₱755 on September 26, 2026. The increase is ₱60 ÷ ₱695 = 8.63%. A rate of ₱8.00 a piece rises by ₱0.69 to about ₱8.69. Check the specific wage order for your region, because it can add its own rules for workers paid by results.
              </p>

              {/* H2: Holiday pay */}
              <h2 style={h2}>How to Compute Holiday Pay for a Piece-Rate Worker</h2>
              <p style={{ marginBottom: "1rem" }}>
                The DOLE Handbook sets the rule: holiday pay for a piece-rate worker is not less than the average daily earnings for the last seven actual workdays before the regular holiday, and never less than the statutory minimum wage. &quot;Actual workdays&quot; are days the worker really worked and produced output. Take a worker whose last seven actual workdays earned:
              </p>
              <Table head={["Actual workday", "Earnings"]} rows={holidayRows} rightCols={[1]} />
              <p style={{ marginBottom: "2.5rem" }}>
                ₱5,695 ÷ 7 = <strong>₱813.57</strong>, which is above the ₱755 minimum, so that is the holiday pay for an unworked regular holiday. If the average had come out below ₱755, the pay would be ₱755. For the premium rates when the holiday is worked, see our <Link href="/blog/philippine-holiday-pay-computation-guide" style={link}>holiday pay computation guide</Link>.
              </p>

              {/* H2: 13th month */}
              <h2 style={h2}>How to Compute 13th Month Pay for Piece-Rate Workers</h2>
              <p style={{ marginBottom: "1rem" }}>
                DOLE&apos;s November 2026 reminder lists piece-rate workers among those covered and says total earnings from production or output are the base. The formula is the usual one: total basic salary earned in the calendar year ÷ 12, paid on or before December 24. DOLE&apos;s own example is a piece-rate worker who earned ₱120,000 and receives ₱10,000.
              </p>
              <Table head={["Period", "Earnings from output"]} rows={thirteenthRows} rightCols={[1]} />
              <p style={{ marginBottom: "1rem" }}>
                The base leaves out overtime, premium and holiday pay, night shift differential and allowances that are not part of basic pay, so the ₱813.57 holiday pay above would not be added to the ₱120,000. Workers who leave mid-year get their share in proportion to what they earned. Our <Link href="/blog/13th-month-pay-computation-philippines-2026" style={link}>13th month pay computation guide</Link> and the <Link href="/blog/paano-mag-compute-13th-month-pay-2026" style={link}>Tagalog version</Link> cover the rest.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                <strong>The pakyaw exception.</strong> Section 3(e) of the rules implementing PD 851 exempts employers of workers paid on a task basis, or a fixed amount for a specific job irrespective of the time consumed. In <em>David v. Macasio</em> the Supreme Court applied it and denied the butcher 13th month pay while still awarding holiday pay and service incentive leave. Use it with care: a worker paid per unit, under supervision, is a piece-rate worker and is covered.
              </p>

              {/* H2: Records */}
              <h2 style={h2}>What Records Payroll Must Keep</h2>
              <p style={{ marginBottom: "1rem" }}>
                Section 10, Rule X of Book III requires production records showing each worker&apos;s daily output, gross earnings and actual hours on the job, signed or thumbmarked by the worker. Where the output rates were fixed by DOLE or meet the Section 8, Rule VII standards, time records may be skipped, but daily output and gross earnings records may not.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                Contributions follow the month&apos;s actual earnings, so the SSS bracket can move from month to month. Our <Link href="/blog/sss-philhealth-pagibig-deductions-by-salary-2026" style={link}>deductions by salary guide</Link> shows the amounts at each level.
              </p>

              {/* H2: Mistakes */}
              <h2 style={h2}>Common Piece-Rate Payroll Mistakes</h2>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Letting low output drag pay under the minimum.</strong> On a slow day the worker still has to reach the minimum for the hours worked. The top-up is the employer&apos;s cost.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Freezing the rate per piece after a wage order.</strong> A rate that was lawful at ₱695 a day can fail the minimum wage test at ₱755. Recompute each wage order.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Skipping holiday pay because the pay is by output.</strong> Holiday pay applies to piece-rate workers. The base is the seven-day average, not zero.
              </p>
              <p style={{ ...mistake, marginBottom: "2.5rem" }}>
                <strong style={{ color: "#111827" }}>Using &quot;pakyaw&quot; as a label for supervised staff.</strong> If you set the schedule, the place and the method, the worker is an employee and the 13th month exemption is hard to defend. See also the <Link href="/blog/philippine-payroll-errors-msme" style={link}>common payroll errors</Link>.
              </p>

              {/* CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA One Payroll is included with YAHSHUA HRIS.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Paying by units or by the job? Ask in a demo whether the piece-rate quantities in YAHSHUA One Payroll fit your scheme.
                </p>
                <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See what is included <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {pieceRatePakyawFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === pieceRatePakyawFaqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://bwc.dole.gov.ph/wp-content/uploads/2024/10/Workers-Statutory-Monetary-Benefits-Handbook-2024-Edition.pdf" target="_blank" rel="noopener noreferrer">DOLE Handbook on Workers&apos; Statutory Monetary Benefits (2024 edition)</a>;{" "}
                  <a href="https://lawphil.net/statutes/repacts/ra1989/omnibus_labor_1989.html" target="_blank" rel="noopener noreferrer">Omnibus Rules Implementing the Labor Code, Book III</a>;{" "}
                  <a href="https://lawphil.net/judjuris/juri2014/jul2014/gr_195466_2014.html" target="_blank" rel="noopener noreferrer">David v. Macasio, G.R. No. 195466</a>;{" "}
                  <a href="https://lawphil.net/judjuris/juri1997/sep1997/gr_116593_1997.html" target="_blank" rel="noopener noreferrer">Pulp and Paper, Inc. v. NLRC, G.R. No. 116593</a>;{" "}
                  <a href="https://lawphil.net/statutes/repacts/ra1989/ra_6727_1989.html" target="_blank" rel="noopener noreferrer">Republic Act No. 6727 and its implementing rules</a>; Presidential Decree No. 851 and its implementing rules; Labor Code Articles 95 and 101; Philippine News Agency, DOLE 13th month reminder (November 27, 2026). Verified December 29, 2026. The worked examples are our own arithmetic. This article does not constitute legal advice.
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
                  <Link href="/blog/employee-vs-independent-contractor-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Employee vs. Independent Contractor: How DOLE Classification Rules Affect Your Payroll Risk →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/13th-month-pay-computation-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    13th Month Pay Computation 2026: The Formula and Common Mistakes →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-holiday-pay-computation-guide" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holiday Pay Computation Guide →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/overtime-pay-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Overtime Pay Computation in the Philippines (2026): Rates, Formula, and ₱755 Examples →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/ncr-minimum-wage-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    NCR Minimum Wage 2026: What Employers Need to Know →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-leave-entitlements-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Leave Entitlements 2027: Every Statutory Leave Employers Must Grant →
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
              Paying by output? Ask if payroll fits your scheme.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask whether its piece-rate quantities fit your piece-rate or pakyaw arrangement.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=piece_rate_pakyaw_payroll"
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

export default PieceRatePakyawPayrollArticle;
