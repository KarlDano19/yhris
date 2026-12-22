import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollFadeIn from "@/components/pages/(un-auth)/(landing-page)/landing-page/components/ScrollFadeIn";
import { holidays2027Faqs } from "@/lib/blogFaqs";

const h2 = { fontSize: "1.5rem", fontWeight: "700", color: "#111827", marginTop: "3rem", marginBottom: "1rem" } as const;
const th = { padding: "0.75rem 1rem", color: "#6b7280", fontWeight: "600" } as const;
const tableWrap = { overflowX: "auto", marginBottom: "1.5rem" } as const;
const table = { width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" } as const;
const link = { color: "hsl(var(--lp-primary))", fontWeight: 600 } as const;

const holidays = [
  { d: "Jan 1", day: "Friday", h: "New Year's Day", t: "Regular holiday" },
  { d: "Feb 6", day: "Saturday", h: "Chinese New Year", t: "Special non-working day" },
  { d: "Feb 25", day: "Thursday", h: "EDSA People Power Revolution Anniversary", t: "Special working day" },
  { d: "Mar 25", day: "Thursday", h: "Maundy Thursday", t: "Regular holiday" },
  { d: "Mar 26", day: "Friday", h: "Good Friday", t: "Regular holiday" },
  { d: "Mar 27", day: "Saturday", h: "Black Saturday", t: "Special non-working day" },
  { d: "Apr 9", day: "Friday", h: "Araw ng Kagitingan", t: "Regular holiday" },
  { d: "May 1", day: "Saturday", h: "Labor Day", t: "Regular holiday" },
  { d: "Jun 12", day: "Saturday", h: "Independence Day", t: "Regular holiday" },
  { d: "Aug 21", day: "Saturday", h: "Ninoy Aquino Day", t: "Special non-working day" },
  { d: "Aug 30", day: "Monday", h: "National Heroes Day", t: "Regular holiday" },
  { d: "Nov 1", day: "Monday", h: "All Saints' Day", t: "Special non-working day" },
  { d: "Nov 2", day: "Tuesday", h: "All Souls' Day", t: "Special non-working day" },
  { d: "Nov 30", day: "Tuesday", h: "Bonifacio Day", t: "Regular holiday" },
  { d: "Dec 8", day: "Wednesday", h: "Feast of the Immaculate Conception of Mary", t: "Special non-working day" },
  { d: "Dec 24", day: "Friday", h: "Christmas Eve", t: "Special non-working day" },
  { d: "Dec 25", day: "Saturday", h: "Christmas Day", t: "Regular holiday" },
  { d: "Dec 30", day: "Thursday", h: "Rizal Day", t: "Regular holiday" },
  { d: "Dec 31", day: "Friday", h: "Last Day of the Year", t: "Special non-working day" },
];

const Holidays2027Article = () => {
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
                Philippine Holidays 2027: Every Regular and Special Day, and What Each One Pays
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Proclamation No. 1427 sets 10 regular holidays, 8 special non-working days and 1 special working day for 2027, with Eidul Fitr and Eidul Adha still to be proclaimed. Six of those days fall on a Saturday, which matters for any employee whose rest day is Saturday. DOLE Labor Advisory No. 17, Series of 2026, sets the pay rules for all of them.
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
              src="/blog/philippine-holidays-2027-regular-special-days-pay.png"
              alt="Philippine holidays 2027: regular holidays and special non-working days with pay rules"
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
                  <strong style={{ color: "hsl(38, 92%, 38%)" }}>Last verified: December 2, 2026.</strong> The dates come from Proclamation No. 1427, signed September 8, 2026, read on the Lawphil and Supreme Court E-Library sites. The pay rules come from DOLE Labor Advisory No. 17, Series of 2026, released on September 30, 2026, as reported by GMA News, the Philippine Daily Inquirer and PMAP; we did not open the advisory PDF itself. The Government can still declare additional special days, so check dole.gov.ph before each payroll.
                </p>
              </div>

              {/* H2: The list */}
              <h2 style={h2}>The 2027 Holiday List</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Date</th>
                      <th style={{ ...th, textAlign: "left" }}>Holiday</th>
                      <th style={{ ...th, textAlign: "left" }}>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holidays.map((row, i) => (
                      <tr key={row.d} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500", whiteSpace: "nowrap" }}>{row.d} ({row.day})</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.h}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.t}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "1rem" }}>
                That is 10 regular holidays, 8 special non-working days and 1 special working day. The proclamation lists National Heroes Day as the last Monday of August, which is August 30, 2027. Eidul Fitr and Eidul Adha are also regular holidays, but each is proclaimed separately once the Islamic calendar dates are determined, so they are not in the table. Add them to your payroll calendar when the proclamations come out.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                February 25, the EDSA anniversary, is a special <em>working</em> day. DOLE treats it as an ordinary working day: 100% of the wage for the first eight hours if worked, 125% of the hourly rate beyond eight hours, and no work, no pay if not worked.
              </p>

              {/* H2: What each type pays */}
              <h2 style={h2}>What Each Type of Day Pays</h2>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Situation</th>
                      <th style={{ ...th, textAlign: "left" }}>Regular holiday</th>
                      <th style={{ ...th, textAlign: "left" }}>Special non-working day</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Not worked", r: "100% of the wage, if the employee worked or was on paid leave the day before", n: "No work, no pay, unless policy, practice or a CBA grants pay" },
                      { s: "Worked, first 8 hours", r: "200%", n: "130%" },
                      { s: "Worked, also the rest day", r: "200% x 130% (260%)", n: "150%" },
                      { s: "Each overtime hour", r: "Hourly rate x 200% x 130%", n: "Hourly rate x 130% x 130%" },
                      { s: "Each overtime hour, also the rest day", r: "Hourly rate x 200% x 130% x 130%", n: "Hourly rate x 150% x 130%" },
                    ].map((row, i) => (
                      <tr key={row.s} style={{ borderBottom: "1px solid rgba(0,0,0,0.06)", background: i % 2 === 0 ? "rgba(255,193,7,0.03)" : "transparent" }}>
                        <td style={{ padding: "0.75rem 1rem", color: "#111827", fontWeight: "500" }}>{row.s}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.r}</td>
                        <td style={{ padding: "0.75rem 1rem", color: "#374151" }}>{row.n}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={{ marginBottom: "2.5rem" }}>
                These rates are the same as the 2026 rules, and the explanation of each is in our{" "}
                <Link href="/blog/philippine-holiday-pay-computation-guide" style={link}>holiday pay guide</Link>. For the day-before rule on an unworked regular holiday, DOLE adds that if the day before is a non-working day in the establishment or the employee&apos;s rest day, the check moves back to the day the employee worked or was on paid leave before it.
              </p>

              {/* H2: Saturdays */}
              <h2 style={h2}>Six Holidays Fall on a Saturday</h2>
              <p style={{ marginBottom: "1rem" }}>
                Three regular holidays (Labor Day on May 1, Independence Day on June 12 and Christmas Day on December 25) and three special non-working days (Chinese New Year on February 6, Black Saturday on March 27 and Ninoy Aquino Day on August 21) land on a Saturday in 2027. No holiday falls on a Sunday.
              </p>
              <p style={{ marginBottom: "1rem" }}>
                For employees who work Monday to Saturday, a Saturday holiday is an ordinary working-day holiday. For employees on a Monday to Friday schedule, Saturday is the rest day, so a holiday that day is a holiday on a rest day, and the rest day rates apply if they work, as set out in our <Link href="/blog/rest-day-overtime-rdot-computation-philippines" style={link}>RDOT computation guide</Link>. Here is what an employee on the current{" "}
                <Link href="/blog/ncr-minimum-wage-2026" style={link}>NCR minimum wage</Link> of ₱755 a day earns (hourly rate ₱94.375):
              </p>
              <div style={tableWrap}>
                <table style={table}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid rgba(0,0,0,0.1)" }}>
                      <th style={{ ...th, textAlign: "left" }}>Scenario</th>
                      <th style={{ ...th, textAlign: "left" }}>Computation</th>
                      <th style={{ ...th, textAlign: "left" }}>Pay</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { s: "Works Labor Day, Saturday is a normal workday", c: "755 x 200%", p: "₱1,510.00" },
                      { s: "Works Labor Day, Saturday is the rest day", c: "755 x 200% x 130%", p: "₱1,963.00" },
                      { s: "Each overtime hour on Labor Day, rest day", c: "(755 / 8) x 200% x 130% x 130%", p: "₱318.99" },
                      { s: "Works Black Saturday, normal workday", c: "755 x 130%", p: "₱981.50" },
                      { s: "Works Black Saturday, rest day", c: "755 x 150%", p: "₱1,132.50" },
                      { s: "Each overtime hour on Black Saturday, rest day", c: "(755 / 8) x 150% x 130%", p: "₱184.03" },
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
              <p style={{ marginBottom: "1rem" }}>
                If the employee does not work a regular holiday that is also the rest day, DOLE Memorandum Circular No. 01, Series of 2004, on declared holidays says the pay is 100% of the wage. Monthly-paid employees are a separate question: whether a monthly salary already covers holidays depends on the divisor your contract and payroll use, so confirm that treatment before you rely on a rule of thumb.
              </p>
              <p style={{ marginBottom: "2.5rem" }}>
                A Saturday holiday also affects daily-paid staff who normally work Saturdays, because an unworked regular holiday is paid only when the day-before condition is met. For Labor Day, Independence Day and Christmas Day that day is a Friday, and for Christmas Day it is Christmas Eve, itself a special non-working day, so check how your establishment treats it.
              </p>

              {/* H2: Clusters */}
              <h2 style={h2}>Holiday Clusters to Plan Around</h2>
              <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem", listStyleType: "disc" }}>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>March 25 to 27:</strong> Maundy Thursday and Good Friday are regular holidays, and Black Saturday is a special non-working day, so a Thursday to Saturday run with two different pay rules.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>November 1 and 2:</strong> All Saints&apos; Day (Monday) and All Souls&apos; Day (Tuesday) are back-to-back special non-working days.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>December 24, 25, 30 and 31:</strong> two special days (Friday the 24th and 31st) and two regular holidays (Saturday the 25th and Thursday the 30th) in one fortnight. Christmas Eve is special, not regular, so no work means no pay unless your policy says otherwise.</li>
                <li style={{ marginBottom: "0.5rem" }}><strong style={{ color: "#111827" }}>January 1, 2027:</strong> New Year&apos;s Day is a Friday, and the day before it is December 31, 2026, a special non-working day. If your establishment is closed on December 31, the day-before check moves back to the last day the employee worked or was on paid leave.</li>
              </ul>
              <p style={{ marginBottom: "2.5rem" }}>
                The December 2026 calendar, with what each day pays, is in our holiday pay guide. January also brings the{" "}
                <Link href="/blog/13th-month-pay-report-dole-philippines-2027" style={link}>13th month pay report</Link> deadline, which is easy to miss next to the New Year holiday.
              </p>

              {/* H2: Checklist */}
              <h2 style={h2}>Payroll Checklist for the 2027 Holidays</h2>
              <ol style={{ paddingLeft: "1.5rem", marginBottom: "2rem", listStyleType: "decimal" }}>
                <li style={{ marginBottom: "0.5rem" }}>Load the 19 dates and their types, and leave room for Eidul Fitr and Eidul Adha.</li>
                <li style={{ marginBottom: "0.5rem" }}>Mark each employee&apos;s rest day, because six holidays land on a Saturday.</li>
                <li style={{ marginBottom: "0.5rem" }}>Set the day-before check for every regular holiday, including how it treats a closed establishment or a rest day.</li>
                <li style={{ marginBottom: "0.5rem" }}>Decide and write down your policy on special non-working days: no work, no pay, or paid.</li>
                <li style={{ marginBottom: "0.5rem" }}>Confirm how your monthly-paid employees&apos; divisor treats holidays.</li>
                <li style={{ marginBottom: "0.5rem" }}>Watch dole.gov.ph for the labor advisory DOLE issues for the holidays of each month, and for any newly declared special day.</li>
              </ol>

              {/* YAHSHUA CTA callout */}
              <div style={{ background: "#FFFBF0", border: "1px solid rgba(255,193,7,0.25)", borderRadius: "16px", padding: "2rem", marginBottom: "3rem" }}>
                <p style={{ color: "#111827", fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.05rem" }}>
                  YAHSHUA HRIS comes with YAHSHUA One Payroll, which applies regular holiday, special holiday and rest day multipliers.
                </p>
                <p style={{ color: "#6b7280", marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Book a free demo and ask how your holiday calendar is loaded for 2027 and how Saturday rest days are handled.
                </p>
                <Link href="/features" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
                  See how YAHSHUA handles holiday pay <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* FAQ */}
              <h2 style={{ ...h2, marginBottom: "1.5rem" }}>Frequently Asked Questions</h2>
              {holidays2027Faqs.map((f, i) => (
                <div key={f.q} style={{ marginBottom: i === holidays2027Faqs.length - 1 ? "3rem" : "2rem" }}>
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
                  <a href="https://lawphil.net/executive/proc/proc2026/proc_1427_2026.html" target="_blank" rel="noopener noreferrer">Proclamation No. 1427, Series of 2026</a>;{" "}
                  <a href="https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/7/102791" target="_blank" rel="noopener noreferrer">Supreme Court E-Library copy</a>;{" "}
                  <a href="https://www.gmanetwork.com/news/money/economy/1004230/dole-releases-2027-holiday-pay-rules/story/" target="_blank" rel="noopener noreferrer">GMA News on Labor Advisory No. 17</a>;{" "}
                  <a href="https://newsinfo.inquirer.net/2314187/dole-releases-holiday-pay-guidelines-for-2027" target="_blank" rel="noopener noreferrer">Philippine Daily Inquirer</a>;{" "}
                  <a href="https://pmap.org.ph/circular-no-2026-064-labor-advisory-no-17-series-of-2026-payment-of-wages-for-the-regular-holidays-special-non-working-days-and-special-working-day-for-the-year-2027/" target="_blank" rel="noopener noreferrer">PMAP Circular No. 2026-064</a>;{" "}
                  <a href="https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/11/45341" target="_blank" rel="noopener noreferrer">DOLE Memorandum Circular No. 01, Series of 2004</a>;{" "}
                  <a href="https://www.grantthornton.com.ph/technical-alerts/outsourcing-alert/2025/dole-labor-advisory-no-12-25/" target="_blank" rel="noopener noreferrer">Grant Thornton on Labor Advisory No. 12-25</a>. Verified December 2, 2026. This article does not constitute legal advice.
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
                  <Link href="/blog/philippine-holiday-pay-computation-guide" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Holiday Pay Computation: A Complete Employer Guide →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/night-differential-holiday-pay-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Night Differential and Holiday Pay: How the Rates Stack →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/overtime-pay-computation-philippines" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Overtime Pay Computation in the Philippines →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/q4-payroll-compliance-deadlines-philippines-2026" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Your Q4 Compliance Countdown →
                  </Link>
                </li>
                <li>
                  <Link href="/blog/philippine-payroll-compliance-calendar-2027" className="text-sm font-semibold" style={{ color: "hsl(var(--lp-primary))" }}>
                    Philippine Payroll Compliance Calendar 2027: Every Employer Deadline →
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
              Get the 2027 holiday calendar into payroll before January.
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-xl mx-auto">
              Book a free demo and ask how YAHSHUA HRIS and Payroll handles holiday and rest day pay for your team.
            </p>
            <a
              href="https://calendly.com/clientrelations-abba/presentation?utm_source=website&utm_medium=blog&utm_campaign=holidays_2027"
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

export default Holidays2027Article;
