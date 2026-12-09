import { Metadata } from 'next';
import PayrollComplianceCalendar2027Article from "@/components/pages/(un-auth)/(landing-page)/blog/articles/PayrollComplianceCalendar2027Article";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { complianceCalendar2027Faqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: 'Philippine Payroll Compliance Calendar 2027: Employer Deadlines',
  description: 'SSS, PhilHealth, Pag-IBIG and BIR 1601-C dates for every month of 2027, the January filings, and which deadlines fall on a weekend or holiday. Verified December 2026.',
  keywords: 'payroll compliance calendar 2027 Philippines, employer deadlines 2027, SSS remittance deadline 2027, PhilHealth remittance schedule 2027, BIR 1601-C 2027, BIR Form 2316 January 2027, Pag-IBIG remittance schedule 2027, HR compliance calendar Philippines',
  openGraph: {
    images: blogCoverImages('philippine-payroll-compliance-calendar-2027'),
    title: 'Philippine Payroll Compliance Calendar 2027: Every Employer Deadline, Month by Month',
    description: 'All 12 months of SSS, PhilHealth, Pag-IBIG and BIR 1601-C dates, the January 2027 filings, and the deadlines that land on a weekend or holiday.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['philippine-payroll-compliance-calendar-2027'].published),
    modifiedTime: blogIso(BLOG_DATES['philippine-payroll-compliance-calendar-2027'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('philippine-payroll-compliance-calendar-2027'),
    card: 'summary_large_image',
    title: 'Philippine Payroll Compliance Calendar 2027: Employer Deadlines',
    description: 'Month-by-month SSS, PhilHealth, Pag-IBIG and BIR dates for 2027, with the weekend and holiday traps flagged.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027#article",
      "headline": "Philippine Payroll Compliance Calendar 2027: Every Employer Deadline, Month by Month",
      "description": "Monthly SSS, PhilHealth, Pag-IBIG and BIR 1601-C deadlines for 2027, the January 2027 filings, and the deadlines that fall on a weekend or holiday, with the day we suggest paying or filing.",
      "image": blogCoverUrl('philippine-payroll-compliance-calendar-2027'),
      "datePublished": blogIso(BLOG_DATES['philippine-payroll-compliance-calendar-2027'].published),
      "dateModified": blogIso(BLOG_DATES['philippine-payroll-compliance-calendar-2027'].modified),
      "author": {
        "@type": "Organization",
        "name": "YAHSHUA HRIS Team",
        "url": "https://yahshuahris.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "YAHSHUA HRIS",
        "logo": {
          "@type": "ImageObject",
          "url": "https://yahshuahris.com/logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027"
      },
      "keywords": "payroll compliance calendar 2027 Philippines, SSS remittance deadline 2027, PhilHealth remittance schedule 2027, BIR 1601-C 2027, employer deadlines 2027"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027#faq",
      "mainEntity": complianceCalendar2027Faqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.a
        }
      }))
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Payroll Compliance Calendar 2027", "item": "https://yahshuahris.com/blog/philippine-payroll-compliance-calendar-2027" }
      ]
    }
  ]
};

const PayrollComplianceCalendar2027Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Payroll Compliance Calendar 2027', content_category: 'blog' }} />
      <PayrollComplianceCalendar2027Article />
    </>
  );
};

export default PayrollComplianceCalendar2027Page;
