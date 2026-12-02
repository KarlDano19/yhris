import { Metadata } from 'next';
import ThirteenthMonthReportArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/ThirteenthMonthReportArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { thirteenthMonthReportFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: '13th Month Pay Report to DOLE 2027: Deadline and How to File',
  description: 'File the 13th month pay compliance report at reports.dole.gov.ph by January 15, 2027. What goes in it, how to file step by step, and what happens if you skip it.',
  keywords: '13th month pay report DOLE, 13th month pay compliance report 2027, reports.dole.gov.ph 13th month, DOLE online compliance portal, Labor Advisory 21 2026, 13th month pay report deadline January 15, how to file 13th month pay report',
  openGraph: {
    images: blogCoverImages('13th-month-pay-report-dole-philippines-2027'),
    title: '13th Month Pay Report to DOLE: The January 15, 2027 Deadline and How to File It',
    description: 'Pay by December 24, 2026, then file the report of compliance by January 15, 2027. The eight items it contains, the filing steps, and the risk of not filing.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['13th-month-pay-report-dole-philippines-2027'].published),
    modifiedTime: blogIso(BLOG_DATES['13th-month-pay-report-dole-philippines-2027'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('13th-month-pay-report-dole-philippines-2027'),
    card: 'summary_large_image',
    title: '13th Month Pay Report to DOLE 2027: Deadline and How to File',
    description: 'Report of compliance due January 15, 2027 on reports.dole.gov.ph. Contents, filing steps and what happens if you do not file.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027#article",
      "headline": "13th Month Pay Report to DOLE: The January 15, 2027 Deadline and How to File It",
      "description": "Employers must pay 13th month pay by December 24, 2026 and file a report of compliance on the DOLE Online Compliance Portal not later than January 15, 2027. What the report contains, how to file it, and the risk of not filing.",
      "image": blogCoverUrl('13th-month-pay-report-dole-philippines-2027'),
      "datePublished": blogIso(BLOG_DATES['13th-month-pay-report-dole-philippines-2027'].published),
      "dateModified": blogIso(BLOG_DATES['13th-month-pay-report-dole-philippines-2027'].modified),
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
        "@id": "https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027"
      },
      "keywords": "13th month pay report DOLE, 13th month pay compliance report 2027, reports.dole.gov.ph, DOLE online compliance portal, Labor Advisory 21 2026"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027#faq",
      "mainEntity": thirteenthMonthReportFaqs.map((f) => ({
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
      "@id": "https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "13th Month Pay Report to DOLE", "item": "https://yahshuahris.com/blog/13th-month-pay-report-dole-philippines-2027" }
      ]
    }
  ]
};

const ThirteenthMonthReportPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: '13th Month Pay Report to DOLE 2027', content_category: 'blog' }} />
      <ThirteenthMonthReportArticle />
    </>
  );
};

export default ThirteenthMonthReportPage;
