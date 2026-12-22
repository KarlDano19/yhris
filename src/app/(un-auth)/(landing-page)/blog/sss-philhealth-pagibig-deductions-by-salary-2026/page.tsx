import { Metadata } from 'next';
import GovernmentDeductionsBySalaryArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/GovernmentDeductionsBySalaryArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { governmentDeductionsFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

const SLUG = 'sss-philhealth-pagibig-deductions-by-salary-2026';
const URL = `https://yahshuahris.com/blog/${SLUG}`;

export const metadata: Metadata = {
  title: 'SSS, PhilHealth, Pag-IBIG Deductions 2026: By Salary',
  description: 'On a ₱20,000 salary the employee pays ₱1,700 and the employer ₱2,730 for SSS, PhilHealth and Pag-IBIG. Full salary table, ceilings and examples.',
  keywords: 'sss philhealth pagibig deduction by salary 2026, how much is the deduction for sss pagibig and philhealth, sss monthly contribution 2026, philhealth deduction 2026, pag ibig monthly contribution 2026, sss deduction 2026, government deductions philippines salary, employee and employer share sss philhealth pagibig, kaltas sss philhealth pagibig',
  openGraph: {
    images: blogCoverImages(SLUG),
    title: 'SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026): How Much Comes Out of Your Pay',
    description: 'Employee and employer shares for all three contributions at ten salary levels, the ceilings, three worked examples and the common payroll mistakes.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES[SLUG].published),
    modifiedTime: blogIso(BLOG_DATES[SLUG].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages(SLUG),
    card: 'summary_large_image',
    title: 'SSS, PhilHealth, Pag-IBIG Deductions 2026: By Salary',
    description: '₱20,000 salary: ₱1,000 SSS + ₱500 PhilHealth + ₱200 Pag-IBIG = ₱1,700 from the employee. See ten salary levels and the employer share.',
  },
  alternates: {
    canonical: URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      "headline": "SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026): How Much Comes Out of Your Pay",
      "description": "On a ₱20,000 monthly salary the employee pays ₱1,000 to SSS, ₱500 to PhilHealth and ₱200 to Pag-IBIG (₱1,700 in total) and the employer adds ₱2,730. Employee and employer shares at ten salary levels, with the ceilings for each contribution.",
      "inLanguage": "en",
      "image": blogCoverUrl(SLUG),
      "datePublished": blogIso(BLOG_DATES[SLUG].published),
      "dateModified": blogIso(BLOG_DATES[SLUG].modified),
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
        "@id": URL
      },
      "keywords": "sss philhealth pagibig deduction by salary 2026, sss deduction 2026, philhealth deduction 2026, pag ibig monthly contribution 2026"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": governmentDeductionsFaqs.map((f) => ({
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
      "@id": `${URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026)", "item": URL }
      ]
    }
  ]
};

const GovernmentDeductionsBySalaryPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'SSS, PhilHealth and Pag-IBIG Deductions by Salary (2026)', content_category: 'blog' }} />
      <GovernmentDeductionsBySalaryArticle />
    </>
  );
};

export default GovernmentDeductionsBySalaryPage;
