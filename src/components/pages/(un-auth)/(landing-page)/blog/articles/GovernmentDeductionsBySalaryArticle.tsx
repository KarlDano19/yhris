import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { governmentDeductionsFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { textAlign: "left" as const, padding: "0.6rem 0.75rem", color: "#6b7280", fontWeight: "600" };
const td = { padding: "0.6rem 0.75rem", color: "#374151", verticalAlign: "top" as const };
const box = { background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.25rem 1.5rem", marginBottom: "1.25rem" } as const;
const mistake = { marginBottom: "1rem", padding: "1rem 1.25rem", borderLeft: "3px solid rgba(255,193,7,0.5)", background: "rgba(255,193,7,0.05)", borderRadius: "0 8px 8px 0" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;

const Table = ({ head, rows, rightCols = [], boldLast = false }: { head: string[]; rows: string[][]; rightCols?: number[]; boldLast?: boolean }) => (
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
              const isTotal = boldLast && j === r.length - 2;
              const style = rightCols.includes(j)
                ? { ...td, textAlign: "right" as const, whiteSpace: "nowrap" as const, ...(isTotal ? { color: "#111827", fontWeight: 700 } : {}) }
                : (j === 0 ? { ...td, color: "#111827", fontWeight: 500 } : td);
              return <td key={j} style={style}>{c}</td>;
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const employeeRows = [
  ["₱10,000", "₱500", "₱250", "₱200", "₱950", "9.5%"],
  ["₱15,000", "₱750", "₱375", "₱200", "₱1,325", "8.8%"],
  ["₱20,000", "₱1,000", "₱500", "₱200", "₱1,700", "8.5%"],
  ["₱25,000", "₱1,250", "₱625", "₱200", "₱2,075", "8.3%"],
  ["₱30,000", "₱1,500", "₱750", "₱200", "₱2,450", "8.2%"],
  ["₱35,000", "₱1,750", "₱875", "₱200", "₱2,825", "8.1%"],
  ["₱40,000", "₱1,750", "₱1,000", "₱200", "₱2,950", "7.4%"],
  ["₱50,000", "₱1,750", "₱1,250", "₱200", "₱3,200", "6.4%"],
  ["₱75,000", "₱1,750", "₱1,875", "₱200", "₱3,825", "5.1%"],
  ["₱100,000 and above", "₱1,750", "₱2,500", "₱200", "₱4,450", "4.5% at ₱100,000"],
];

const employerRows = [
  ["₱10,000", "₱1,000", "₱10", "₱250", "₱200", "₱1,460", "14.6%"],
  ["₱15,000", "₱1,500", "₱30", "₱375", "₱200", "₱2,105", "14.0%"],
  ["₱20,000", "₱2,000", "₱30", "₱500", "₱200", "₱2,730", "13.7%"],
  ["₱25,000", "₱2,500", "₱30", "₱625", "₱200", "₱3,355", "13.4%"],
  ["₱30,000", "₱3,000", "₱30", "₱750", "₱200", "₱3,980", "13.3%"],
  ["₱35,000", "₱3,500", "₱30", "₱875", "₱200", "₱4,605", "13.2%"],
  ["₱40,000", "₱3,500", "₱30", "₱1,000", "₱200", "₱4,730", "11.8%"],
  ["₱50,000", "₱3,500", "₱30", "₱1,250", "₱200", "₱4,980", "10.0%"],
  ["₱75,000", "₱3,500", "₱30", "₱1,875", "₱200", "₱5,605", "7.5%"],
  ["₱100,000 and above", "₱3,500", "₱30", "₱2,500", "₱200", "₱6,230", "6.2% at ₱100,000"],
];

const GovernmentDeductionsBySalaryArticle = () => {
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
                SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026): How Much Comes Out of Your Pay
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                On a ₱20,000 monthly salary, the employee pays ₱1,000 to SSS, ₱500 to PhilHealth and ₱200 to Pag-IBIG: ₱1,700 a month, or 8.5% of pay. The employer adds ₱2,730 on top. Each deduction stops growing at its own ceiling, so the total is at most ₱4,450 for the employee and ₱6,230 for the employer.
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
              src="/blog/sss-philhealth-pagibig-deductions-by-salary-2026.png"
              alt="SSS, PhilHealth and Pag-IBIG deductions by salary in 2026: employee and employer shares"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 22, 2026.</strong> The SSS rates, the ₱5,000 to ₱35,000 credit range and the Employees&apos; Compensation premium were checked against the SSS website on that date. The PhilHealth and Pag-IBIG figures come from our contribution table guides, verified in November against PhilHealth Advisory No. 2025-0002 and HDMF Circular No. 460. The tables below are our own arithmetic from those rules. Confirm against each agency&apos;s current schedule before running payroll. This article does not constitute legal or tax advice.
                </p>
              </div>

              {/* Tagalog summary */}
              <div style={{ ...box, marginBottom: "2.5rem" }}>
                <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.9rem", color: "#374151" }}>
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Sa madaling salita (in Tagalog)</strong>
                </p>
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#111827" }}>
                  Sa sahod na ₱20,000 kada buwan, ang kaltas sa empleyado ay ₱1,000 sa SSS, ₱500 sa PhilHealth at ₱200 sa Pag-IBIG, o ₱1,700 lahat. Ang employer ay nagbabayad pa ng sarili nitong bahagi, ₱2,730, na hindi ibinabawas sa sahod mo.
                </p>
              </div>

              {/* H2: Employee table */}
              <h2 style={{ ...h2, marginTop: 0 }}>Employee Deductions by Monthly Salary</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                This is what comes out of the employee&apos;s monthly pay for the three mandatory contributions in 2026. SSS is 5% of the Monthly Salary Credit (MSC), PhilHealth is 2.5% of basic salary, and Pag-IBIG is 2% of pay up to a ₱10,000 cap.
              </p>
              <Table
                head={["Monthly salary", "SSS (5% of MSC)", "PhilHealth (2.5%)", "Pag-IBIG", "Total", "Share of pay"]}
                rightCols={[1, 2, 3, 4, 5]}
                boldLast
                rows={employeeRows}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "2.5rem" }}>
                SSS stops rising at an MSC of ₱35,000, which an employee reaches at ₱34,750 of monthly pay. For MSC above ₱20,000, part of the SSS deduction is credited to the Mandatory Provident Fund (MySSS Pension Booster) instead of regular SS, but it is still inside the 5%. For the brackets between these rows, see our <Link href="/blog/sss-contribution-table-2026-philippines" style={link}>SSS contribution table guide</Link>.
              </p>

              {/* H2: Employer table */}
              <h2 style={h2}>What the Employer Pays on Top</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                The employer&apos;s share is a separate cost, not a deduction from the employee. It is 10% of the MSC for SSS plus a flat Employees&apos; Compensation (EC) premium, 2.5% of salary for PhilHealth, and 2% of the ₱10,000 cap for Pag-IBIG.
              </p>
              <Table
                head={["Monthly salary", "SSS (10%)", "EC", "PhilHealth (2.5%)", "Pag-IBIG", "Total", "Share of pay"]}
                rightCols={[1, 2, 3, 4, 5, 6]}
                boldLast
                rows={employerRows}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "2.5rem" }}>
                The EC premium is ₱10 for an MSC of ₱14,500 or below and ₱30 for an MSC of ₱15,000 or above, and only the employer pays it. Add the two totals to get the amount remitted: ₱4,430 a month for a ₱20,000 salary.
              </p>

              {/* H2: How each is computed */}
              <h2 style={h2}>How Each Deduction Is Computed</h2>
              <p style={{ marginBottom: "1.25rem" }}>
                The three agencies do not share one definition of salary, which is why the combined percentage is not a single number.
              </p>
              <Table
                head={["", "SSS", "PhilHealth", "Pag-IBIG"]}
                rows={[
                  ["Employee rate", "5% of MSC", "2.5% of basic salary", "2% of pay (1% if pay is ₱1,500 or less)"],
                  ["Employer rate", "10% of MSC plus EC", "2.5% of basic salary", "2% of pay"],
                  ["Salary base", "Total actual monthly remuneration, including the mandated cost-of-living allowance, placed in an MSC bracket", "Monthly basic salary", "Monthly compensation (Fund Salary)"],
                  ["Floor and ceiling", "MSC ₱5,000 to ₱35,000", "₱10,000 to ₱100,000", "Capped at ₱10,000"],
                  ["Maximum per side", "₱1,750 (employee), ₱3,500 plus ₱30 EC (employer)", "₱2,500", "₱200"],
                ]}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280", marginBottom: "2.5rem" }}>
                Sources: SSS contribution page and Circular No. 2024-006; PhilHealth Advisory No. 2025-0002; HDMF Circular No. 460. Our guides to each: <Link href="/blog/sss-contribution-table-2026-philippines" style={link}>SSS</Link>, <Link href="/blog/philhealth-contribution-table-2026-philippines" style={link}>PhilHealth</Link>, <Link href="/blog/pagibig-contribution-table-2026-philippines" style={link}>Pag-IBIG</Link>.
              </p>

              {/* H2: Worked examples */}
              <h2 style={h2}>Worked Examples</h2>
              <div style={box}>
                <p style={{ margin: "0 0 0.5rem 0", fontWeight: 600, color: "#111827", fontSize: "0.95rem" }}>Example 1: ₱18,000 a month</p>
                <Table
                  head={["Deduction", "Employee", "Employer"]}
                  rightCols={[1, 2]}
                  rows={[
                    ["SSS (MSC ₱18,000)", "₱900", "₱1,800 + ₱30 EC"],
                    ["PhilHealth (5% of ₱18,000)", "₱450", "₱450"],
                    ["Pag-IBIG (2% of ₱10,000)", "₱200", "₱200"],
                    ["Total", "₱1,550", "₱2,480"],
                  ]}
                />
                <p style={{ margin: 0, fontSize: "0.9rem" }}>The employee takes home ₱16,450 before income tax. The employer remits ₱4,030 in total.</p>
              </div>
              <div style={box}>
                <p style={{ margin: "0 0 0.5rem 0", fontWeight: 600, color: "#111827", fontSize: "0.95rem" }}>Example 2: ₱27,300 a month, a salary between two SSS brackets</p>
                <p style={{ margin: "0 0 0.75rem 0", fontSize: "0.9rem" }}>Pay of ₱27,250 to ₱27,749.99 falls in the ₱27,500 MSC bracket, so SSS is computed on ₱27,500, not on ₱27,300.</p>
                <Table
                  head={["Deduction", "Employee", "Employer"]}
                  rightCols={[1, 2]}
                  rows={[
                    ["SSS (MSC ₱27,500)", "₱1,375", "₱2,750 + ₱30 EC"],
                    ["PhilHealth (5% of ₱27,300)", "₱682.50", "₱682.50"],
                    ["Pag-IBIG (2% of ₱10,000)", "₱200", "₱200"],
                    ["Total", "₱2,257.50", "₱3,662.50"],
                  ]}
                />
              </div>
              <div style={{ ...box, marginBottom: "2.5rem" }}>
                <p style={{ margin: "0 0 0.5rem 0", fontWeight: 600, color: "#111827", fontSize: "0.95rem" }}>Example 3: ₱60,000 a month, where the ceilings apply</p>
                <Table
                  head={["Deduction", "Employee", "Employer"]}
                  rightCols={[1, 2]}
                  rows={[
                    ["SSS (MSC capped at ₱35,000)", "₱1,750", "₱3,500 + ₱30 EC"],
                    ["PhilHealth (5% of ₱60,000)", "₱1,500", "₱1,500"],
                    ["Pag-IBIG (2% of ₱10,000)", "₱200", "₱200"],
                    ["Total", "₱3,450", "₱5,230"],
                  ]}
                />
                <p style={{ margin: 0, fontSize: "0.9rem" }}>Only PhilHealth is still growing at this salary. SSS and Pag-IBIG hit their ceilings earlier.</p>
              </div>

              {/* H2: Why percent falls */}
              <h2 style={h2}>Why the Percentage Falls as Salary Rises</h2>
              <p style={{ marginBottom: "2.5rem" }}>
                Each deduction stops at a ceiling: Pag-IBIG at ₱10,000 of pay, SSS at an MSC of ₱35,000, and PhilHealth at ₱100,000. An employee on ₱10,000 loses 9.5% of pay to the three, an employee on ₱30,000 loses 8.2%, and an employee on ₱100,000 loses 4.5%. The same ceilings are why a senior hire costs the employer a smaller share of pay in contributions than a junior one.
              </p>

              {/* H2: What is not included */}
              <h2 style={h2}>What Is Not in These Totals</h2>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "2.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Withholding tax.</strong> It is a separate computation. The employee shares of SSS, PhilHealth and Pag-IBIG are non-taxable compensation under BIR Revenue Regulations No. 11-2018, so they are subtracted before tax is computed. See our <Link href="/blog/year-end-tax-annualization-philippines-2026" style={link}>year-end tax annualization guide</Link>.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Loan repayments.</strong> SSS and Pag-IBIG salary and housing loan amortizations are deducted in addition to contributions.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>Voluntary extra Pag-IBIG savings.</strong> Members may contribute more than ₱200, but the required amount is ₱200 for the employee.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>The employer&apos;s share.</strong> It is the employer&apos;s own cost, including the EC premium. It is never taken from the employee&apos;s pay.</li>
              </ul>

              {/* H2: Mistakes */}
              <h2 style={h2}>Mistakes Payroll Teams Make</h2>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Using salary instead of the MSC bracket for SSS.</strong> A ₱27,300 salary is computed on ₱27,500, not ₱27,300, and anything above ₱34,750 is computed on ₱35,000.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Applying 2% to the full salary for Pag-IBIG.</strong> The base is capped at ₱10,000, so the maximum from each side is ₱200.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Ignoring the PhilHealth floor and ceiling.</strong> Pay below ₱10,000 is treated as ₱10,000 and pay above ₱100,000 as ₱100,000.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Deducting the EC premium from the employee.</strong> It is employer-only, ₱10 or ₱30 a month.
              </p>
              <p style={mistake}>
                <strong style={{ color: "#111827" }}>Running outdated rates.</strong> SSS was 14% (4.5% employee) until December 2024, and PhilHealth was 4.5% until 2023. A payroll that was not updated underpays every month.
              </p>
              <p style={{ ...mistake, marginBottom: "2.5rem" }}>
                <strong style={{ color: "#111827" }}>Reducing PhilHealth for absences.</strong> PhilHealth&apos;s 2025 advisory leaves undertime, tardiness, leave without pay and absences out of the computation, so the premium follows the fixed basic salary.
              </p>

              {/* H2: Monthly or per cutoff */}
              <h2 style={h2}>Monthly or Per Cutoff?</h2>
              <p style={{ marginBottom: "1rem" }}>
                The amounts in the schedules are monthly. How they are spread across semi-monthly cutoffs is a payroll setup choice: some employers take the full amount in one cutoff, others split it. Pick one method, apply it to every employee, and make sure the monthly total matches the schedule.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                SSS contributions are due by the last day of the month following the applicable month, moving to the next working day when that date is a weekend or holiday. Late remittance carries penalties for all three agencies, which we cover in our <Link href="/blog/sss-philhealth-pagibig-late-remittance-penalties" style={link}>late remittance penalties guide</Link>, and the full year of deadlines is in the <Link href="/blog/philippine-payroll-compliance-calendar-2027" style={link}>2027 payroll compliance calendar</Link>.
              </p>

              {/* H2: 2027 */}
              <h2 style={h2}>Will the Deductions Change in 2027?</h2>
              <p style={{ marginBottom: "2.5rem" }}>
                As of December 22, 2026 we found no announced change to the SSS, PhilHealth or Pag-IBIG rates for 2027. SSS&apos;s own contribution page still shows the 15% schedule effective January 1, 2025 under Circular No. 2024-006, with the same ₱5,000 to ₱35,000 credit range. Read each agency&apos;s circulars before the January payroll, and we will update this page in place if anything changes.
              </p>

              {/* CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA One Payroll is included with YAHSHUA HRIS.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Ask in a demo how it computes the SSS, PhilHealth and Pag-IBIG deductions for each employee, including the ceilings and the employer share.
                </p>
                <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See what is included <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {governmentDeductionsFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === governmentDeductionsFaqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://www.sss.gov.ph/pay-contribution" target="_blank" rel="noopener noreferrer">SSS: Pay Contributions and contribution table</a>;{" "}
                  <a href="https://www.sss.gov.ph/cir-2024-006-employers" target="_blank" rel="noopener noreferrer">SSS Circular No. 2024-006</a>; Republic Act No. 11199 (Social Security Act of 2018); PhilHealth Advisory No. 2025-0002 and Republic Act No. 11223; HDMF Circular No. 460 and Republic Act No. 9679;{" "}
                  <a href="https://bir-cdn.bir.gov.ph/local/pdf/RR%20No.%2011-2018.pdf" target="_blank" rel="noopener noreferrer">BIR Revenue Regulations No. 11-2018</a>. Verified December 22, 2026. The salary tables are our own arithmetic. This article does not constitute legal or tax advice.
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
                  <Link href="/blog/sss-contribution-table-2026-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    SSS Contribution Table 2026: Rates, Brackets and the ₱35,000 Ceiling →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philhealth-contribution-table-2026-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    PhilHealth Contribution Table 2026: Rate, Floor, Ceiling and Employer Share →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/pagibig-contribution-table-2026-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Pag-IBIG Contribution Table 2026: Rate, ₱10,000 Cap and Employer Share →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/sss-mandatory-provident-fund-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    SSS Mandatory Provident Fund: What It Is and How It Changes Payroll →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/sss-philhealth-pagibig-late-remittance-penalties" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    SSS, PhilHealth and Pag-IBIG Late Remittance Penalties →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/year-end-tax-annualization-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Year-End Tax Annualization in the Philippines →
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
              Ask how payroll computes the three deductions.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              YAHSHUA HRIS comes with YAHSHUA One Payroll. Book a free demo and ask how it handles the SSS bracket, the PhilHealth floor and ceiling, and the Pag-IBIG cap for each employee.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=deductions_by_salary_2026"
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

export default GovernmentDeductionsBySalaryArticle;
