import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { leaveEntitlementsFaqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;
const td = { padding: "0.75rem 1rem", color: "#374151", verticalAlign: "top" } as const;
const tdStrong = { padding: "0.75rem 1rem", color: "#111827", fontWeight: "500", verticalAlign: "top" } as const;
const p1 = { marginBottom: "1rem" } as const;
const p2 = { marginBottom: "2.5rem" } as const;
const h3 = { fontSize: "1.1rem", fontWeight: "700", color: "#111827", marginBottom: "0.5rem" } as const;

const quick = [
  { l: "Service incentive leave", law: "Labor Code, Art. 95", d: "5 days a year", who: "Employees with at least 1 year of service, except the exclusions below", pays: "Employer", unused: "Commutable to cash at year-end" },
  { l: "Maternity leave", law: "RA 11210", d: "105 days live birth (+15 for a solo parent), 60 days miscarriage or ETP, optional +30 unpaid", who: "Covered female workers, regardless of civil status or the child's legitimacy", pays: "SSS benefit plus employer salary differential", unused: "Granted per pregnancy" },
  { l: "Paternity leave", law: "RA 8187", d: "7 days", who: "Married male employees, first 4 deliveries of the legitimate spouse he cohabits with", pays: "Employer", unused: "Granted per delivery" },
  { l: "Solo parent leave", law: "RA 8972 as amended by RA 11861", d: "Up to 7 working days a year", who: "Solo parent employees with at least 6 months of service", pays: "Employer", unused: "Forfeitable, non-cumulative" },
  { l: "Leave for victims of violence against women and children", law: "RA 9262, Sec. 43", d: "Up to 10 days, extendible by protection order", who: "Victims under the Act", pays: "Employer", unused: "Extendible by protection order" },
  { l: "Special leave for women", law: "RA 9710, Sec. 18", d: "Up to 2 months", who: "Women employees with 6 months of continuous aggregate service in the last 12 months, after gynecological surgery", pays: "Employer", unused: "Not cumulative" },
];

const LeaveEntitlements2027Article = () => {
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
                Philippine Leave Entitlements 2027: Every Statutory Leave Employers Must Grant
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                The Labor Code requires one paid leave for most employees: 5 days of service incentive leave after a year of service. Every other statutory leave comes from a special law, and each has its own days, eligibility rules and payer. Vacation and sick leave beyond the 5 days are company policy, not law. Here is every statutory leave in one place, and what to do with the unused days.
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
              src="/blog/philippine-leave-entitlements-2027.png"
              alt="Philippine leave entitlements 2027: statutory leaves Philippine employers must grant"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 9, 2026.</strong> We read the text of RA 11210, RA 8187, RA 11861 and RA 9262 on Lawphil, the service incentive leave rule in the Omnibus Rules Implementing the Labor Code, and the SSS maternity and sickness benefit pages. For RA 9710 we relied on the Philippine Commission on Women FAQ and secondary summaries of Section 18. We did not find a change to these entitlements for 2027 in the sources we checked. Lines marked as our advice are suggestions, not rules. This is not legal advice.
                </p>
              </div>

              {/* H2: quick reference */}
              <h2 style={h2}>Statutory Leave in the Philippines at a Glance</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Leave</th>
                      <th style={{ ...th, textAlign: "left" }}>Law</th>
                      <th style={{ ...th, textAlign: "left" }}>Days</th>
                      <th style={{ ...th, textAlign: "left" }}>Who qualifies</th>
                      <th style={{ ...th, textAlign: "left" }}>Who pays</th>
                      <th style={{ ...th, textAlign: "left" }}>Unused days</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quick.map((row, i) => (
                      <tr key={row.l} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={tdStrong}>{row.l}</td>
                        <td style={td}>{row.law}</td>
                        <td style={td}>{row.d}</td>
                        <td style={td}>{row.who}</td>
                        <td style={td}>{row.pays}</td>
                        <td style={td}>{row.unused}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={p2}>
                Two things are not on this list because the law does not create them: a general paid vacation leave and a general paid sick leave. Sickness is covered through service incentive leave and an SSS benefit, both explained below.
              </p>

              {/* H2: SIL */}
              <h2 style={h2}>Service Incentive Leave: The One Leave the Labor Code Requires</h2>
              <p style={p1}>
                Every employee who has rendered at least one year of service is entitled to a yearly service incentive leave of 5 days with pay (Article 95 of the Labor Code). It can be used for vacation or sickness. Under the Omnibus Rules, the leave does not apply to:
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}>Government employees and their political subdivisions, including government-owned and controlled corporations</li>
                <li style={{ marginBottom: "0.5rem" }}>Domestic helpers and persons in the personal service of another</li>
                <li style={{ marginBottom: "0.5rem" }}>Managerial employees</li>
                <li style={{ marginBottom: "0.5rem" }}>Field personnel and others whose time and performance are unsupervised by the employer</li>
                <li style={{ marginBottom: "0.5rem" }}>Employees already enjoying the benefit, or vacation leave with pay of at least 5 days</li>
                <li style={{ marginBottom: "0.5rem" }}>Employees of establishments regularly employing fewer than ten employees</li>
              </ul>
              <p style={p1}>
                The exemption is the employer&apos;s to prove. An employer that claims to be below ten employees has to show it.
              </p>
              <p style={p1}>
                <strong>Unused days turn into cash.</strong> Section 5 of Rule V of the Omnibus Rules says service incentive leave is commutable to its money equivalent if not used or exhausted at the end of the year. The usual computation is the daily rate times the unused days. At the ₱755 NCR minimum daily wage, three unused days come to ₱2,265. The same conversion belongs in the final pay of an employee who leaves, as our <Link href="/blog/final-pay-computation-philippines" style={link}>final pay guide</Link> shows.
              </p>
              <p style={p2}>
                The Omnibus Rules exempt employees who already enjoy vacation leave with pay of at least 5 days. Check your own leave policy against that line before you treat the requirement as met.
              </p>

              {/* H2: Maternity */}
              <h2 style={h2}>Maternity Leave: 105 Days Under RA 11210</h2>
              <p style={p1}>
                Covered female workers in government and the private sector, including the informal economy, get 105 days of maternity leave with full pay for live childbirth, regardless of civil status or the legitimacy of the child. Normal and caesarean delivery are treated the same.
              </p>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong>Solo parent:</strong> 15 additional paid days, for 120 in total.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong>Miscarriage or emergency termination of pregnancy:</strong> 60 days with full pay.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong>Optional extension:</strong> 30 more days without pay, if the worker gives written notice at least 45 days before the leave ends. No prior notice is needed in a medical emergency.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong>Allocation:</strong> the mother may allocate up to 7 days to the child&apos;s father, whether or not they are married, or to an alternate caregiver. SSS says this does not apply to miscarriage or emergency termination.</li>
              </ul>
              <p style={p1}>
                <strong>Who pays.</strong> The worker must receive her full pay. SSS pays the daily maternity benefit to a qualified member. A private employer must advance the full payment within 30 days of the leave application, and SSS reimburses 100% of the benefit advanced once it has proof of payment. The employer carries the salary differential, which is the gap between the SSS benefit and her average weekly or regular wage, subject to exceptions in DOLE guidelines.
              </p>
              <p style={p2}>
                Two employer duties are easy to miss. First, an employer that did not remit the worker&apos;s SSS contributions, or was never told of the pregnancy, must pay SSS damages equal to the benefits she would have received. Keeping contributions current is therefore a leave issue, not only a remittance issue, and our <Link href="/blog/sss-contribution-table-2026-philippines" style={link}>SSS contribution table guide</Link> covers the rates. Second, the allocated days only work if the father or caregiver is currently employed, because SSS asks them to present the mother&apos;s written notice to their own employer.
              </p>

              {/* H2: Paternity */}
              <h2 style={h2}>Paternity Leave: 7 Days Under RA 8187</h2>
              <p style={p1}>
                A married male employee is entitled to 7 days of paternity leave with full pay for the first four deliveries of the legitimate spouse he is cohabiting with. The law counts a miscarriage as a delivery. The employee must tell the employer about the pregnancy and the expected delivery date.
              </p>
              <p style={p2}>
                The Act is limited to married men, so an unmarried father has no claim under it. The 7 days he can receive from the mother&apos;s allocated maternity leave under RA 11210 are his route to leave, and they come out of her 105 days, not on top of them. Where a husband qualifies for both, the allocated days come in addition to his paternity leave.
              </p>

              {/* H2: Solo parent */}
              <h2 style={h2}>Solo Parent Leave: 7 Days Under RA 11861</h2>
              <p style={p1}>
                A solo parent employee who has rendered at least six months of service is granted up to 7 working days of parental leave with pay every year, regardless of employment status, in addition to the leaves under existing laws. The leave is forfeitable and non-cumulative, so unused days do not carry over and, unlike service incentive leave, are not converted to cash.
              </p>
              <p style={p2}>
                Our advice: keep a copy of the Solo Parent Identification Card the local government issues, record its expiry date, and ask for reasonable advance notice. RA 11210 also gives a mother who qualifies as a solo parent 15 extra days of maternity leave, so one employee can hold both entitlements.
              </p>

              {/* H2: VAWC */}
              <h2 style={h2}>Leave for Victims of Violence Against Women and Children: 10 Days</h2>
              <p style={p1}>
                Section 43 of RA 9262 entitles victims to a paid leave of absence of up to 10 days, in addition to other paid leaves under the Labor Code, extendible when a protection order specifies that more time is needed. An employer that prejudices this right is penalized under the Labor Code. An employer that penalizes a co-employee for helping a victim is liable for discrimination.
              </p>
              <p style={p2}>
                Our advice: limit who sees the supporting documents, store them apart from the regular leave file, and do not ask for more than the protection order or barangay certification the employee can give.
              </p>

              {/* H2: Special leave for women */}
              <h2 style={h2}>Special Leave for Women: Up to 2 Months Under RA 9710</h2>
              <p style={p2}>
                A woman employee who has rendered at least six months of continuous aggregate service in the last 12 months, and who undergoes surgery caused by a gynecological disorder, is entitled to special leave of up to two months with full pay, based on her gross monthly compensation. It is granted per qualifying surgery and does not accumulate. Ask for the physician&apos;s certification. We read Section 18 through the Philippine Commission on Women FAQ and secondary summaries, so check the DOLE implementing rules before you set your policy.
              </p>

              {/* H2: Sick leave */}
              <h2 style={h2}>Sick Leave: No Statutory Leave, but an SSS Benefit</h2>
              <p style={p1}>
                The Labor Code has no standalone sick leave. An employee who is sick can use service incentive leave or company sick leave. Beyond that, a qualified SSS member confined for more than three days receives a sickness benefit of 90% of the average daily salary credit for up to 120 days in a calendar year.
              </p>
              <p style={p1}>
                The employee must notify the employer within five calendar days of the start of confinement, unless hospitalized or hurt at work. The employer advances the benefit, and SSS reimburses 100% if the employer notifies SSS within five calendar days of receiving the employee&apos;s notice. SSS has said employed members are expected to use their company sick leave with pay first, and a maternity benefit for the same period bars a sickness benefit.
              </p>
              <p style={p2}>
                SSS&apos;s own example: if the six highest monthly salary credits add up to ₱96,000, the average daily salary credit is ₱533.33, the daily allowance is ₱480 and ten approved days come to ₱4,800.
              </p>

              {/* H2: Company leave */}
              <h2 style={h2}>Company Leave Sits on Top of the Statutory Minimum</h2>
              <p style={p1}>
                Most employers give more than the law requires, such as 10 to 15 days of vacation leave and sick leave. Those extras are set by your policy, contract or collective agreement. A benefit that has become established company practice is hard to withdraw later, because the Labor Code prohibits eliminating or reducing benefits already enjoyed (Article 100). Write each extra leave into the policy with its own accrual, carry-over and conversion rules, so nobody has to guess.
              </p>
              <p style={p2}>
                Most of these entitlements are tested by length of service, 6 months for solo parent and special leave and 1 year for service incentive leave, so record hire dates accurately. Solo parent leave applies regardless of employment status. Our <Link href="/blog/probationary-to-regular-employee-philippines" style={link}>probationary to regular guide</Link> covers how service dates and regularization interact.
              </p>

              {/* H2: Payroll */}
              <h2 style={h2}>How Leave Touches Payroll</h2>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.75rem" }}><strong>13th month pay.</strong> It is one-twelfth of basic salary actually earned, so paid leave counts and unpaid leave does not. In DOLE&apos;s own example at ₱755 a day, 10 days of leave without pay cut that month&apos;s basic salary from ₱19,692.92 to ₱12,142.92. See our <Link href="/blog/13th-month-pay-computation-philippines-2026" style={link}>13th month pay guide</Link>.</li>
                <li style={{ marginBottom: "0.75rem" }}><strong>Year-end conversion.</strong> Unused service incentive leave belongs in the last payroll of the year or in the final pay of anyone who leaves.</li>
                <li style={{ marginBottom: "0.75rem" }}><strong>Tax on monetized leave.</strong> Whether a leave conversion is taxable depends on the days and the benefit ceilings. Our <Link href="/blog/de-minimis-benefits-2026-philippines" style={link}>de minimis benefits guide</Link> has the current limits for unused vacation leave.</li>
                <li style={{ marginBottom: "0.75rem" }}><strong>Maternity and sickness advances.</strong> The employer advances the benefit and claims reimbursement from SSS, so the payroll cash flow runs ahead of the reimbursement.</li>
              </ul>
              <p style={p2}>
                Our advice: for each employee, track the date they reach 6 months and 1 year of service, the balance of each leave type, and which leaves can be converted to cash, which can carry over and which are forfeited. Keep these records in the <Link href="/blog/employee-201-file-philippines" style={link}>201 file</Link> so they survive an audit or a change of payroll staff.
              </p>

              {/* CTA */}
              <div style={{ background: "rgba(255,193,7,0.06)", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "12px", padding: "1.5rem", marginBottom: "3rem" }}>
                <p style={{ fontWeight: "700", color: "#111827", marginBottom: "0.5rem" }}>Tracking leave on spreadsheets?</p>
                <p style={{ color: "#374151", fontSize: "0.95rem", marginBottom: "1rem" }}>
                  Book a free demo and ask how YAHSHUA HRIS and Payroll handles leave balances and carries leave into payroll.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles HR and payroll <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {leaveEntitlementsFaqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === leaveEntitlementsFaqs.length - 1 ? "3rem" : "2rem" }}>
                  <h3 style={h3}>{f.q}</h3>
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
                  <a href="https://lawphil.net/statutes/repacts/ra2019/ra_11210_2019.html" target="_blank" rel="noopener noreferrer">RA 11210 on Lawphil</a>;{" "}
                  <a href="https://lawphil.net/statutes/repacts/ra1996/ra_8187_1996.html" target="_blank" rel="noopener noreferrer">RA 8187 on Lawphil</a>;{" "}
                  <a href="https://lawphil.net/statutes/repacts/ra2022/ra_11861_2022.html" target="_blank" rel="noopener noreferrer">RA 11861 on Lawphil</a>;{" "}
                  <a href="https://lawphil.net/statutes/repacts/ra2004/ra_9262_2004.html" target="_blank" rel="noopener noreferrer">RA 9262 on Lawphil</a>;{" "}
                  <a href="https://library.laborlaw.ph/omnibus-rules-labor-code-book-3" target="_blank" rel="noopener noreferrer">Omnibus Rules, Labor Code, Book III</a>;{" "}
                  <a href="https://www.sss.gov.ph/maternity-benefit" target="_blank" rel="noopener noreferrer">SSS maternity benefit</a>;{" "}
                  <a href="https://www.sss.gov.ph/sickness-benefit" target="_blank" rel="noopener noreferrer">SSS sickness benefit</a>;{" "}
                  <a href="https://pcw.gov.ph/faq-availment-of-special-leave-benefit" target="_blank" rel="noopener noreferrer">Philippine Commission on Women on the special leave benefit</a>;{" "}
                  <a href="https://peopleshr.com/news/13th-month-pay-2026-dole-labor-advisory-21" target="_blank" rel="noopener noreferrer">PeoplesHR on DOLE Labor Advisory No. 21 examples</a>. Verified December 9, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/final-pay-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Final Pay Computation in the Philippines →
                  </Link>
                </li>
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
                  <Link href="/blog/philippine-payroll-compliance-calendar-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Payroll Compliance Calendar 2027 →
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
              Keep leave records ready for payroll and audits.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Book a free demo and ask how YAHSHUA HRIS and Payroll supports your leave management.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=leave_entitlements_2027"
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

export default LeaveEntitlements2027Article;
