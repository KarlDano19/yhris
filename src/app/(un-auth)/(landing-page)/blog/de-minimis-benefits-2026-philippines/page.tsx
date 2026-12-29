import { Metadata } from 'next';
import DeMinimisBenefitsArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/DeMinimisBenefitsArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { deMinimisFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: 'De Minimis Benefits 2026: New BIR Ceilings (RR 29-2025)',
  description: 'BIR Revenue Regulations No. 29-2025 raised de minimis benefit ceilings effective Jan 6, 2026. Full old-vs-new table, what did not change, and the excess-over-ceiling rule.',
  keywords: 'de minimis benefits 2026 Philippines, RR No. 29-2025, BIR de minimis ceiling, rice subsidy 2026, clothing allowance tax exempt Philippines, de minimis benefits list',
  openGraph: {
    images: blogCoverImages('de-minimis-benefits-2026-philippines'),
    title: 'BIR\'s New Tax-Free Benefit Limits (RR No. 29-2025)',
    description: 'Effective January 6, 2026, the BIR raised tax-exempt ceilings on 10 categories of de minimis benefits. What changed, what did not, and how the excess-over-ceiling rule works with the ₱90,000 cap.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['de-minimis-benefits-2026-philippines'].published),
    modifiedTime: blogIso(BLOG_DATES['de-minimis-benefits-2026-philippines'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('de-minimis-benefits-2026-philippines'),
    card: 'summary_large_image',
    title: 'De Minimis Benefits 2026: New BIR Ceilings (RR 29-2025)',
    description: 'Full breakdown of the BIR\'s updated de minimis benefit ceilings effective January 6, 2026.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines#article",
      "headline": "BIR's New Tax-Free Benefit Limits (RR No. 29-2025): What Changed in De Minimis Benefits",
      "description": "BIR Revenue Regulations No. 29-2025, effective January 6, 2026, raised the tax-exempt ceilings on 10 categories of de minimis benefits. What changed, what stayed the same, and how the excess-over-ceiling rule interacts with the ₱90,000 annual cap on 13th month pay and other benefits.",
      "image": blogCoverUrl('de-minimis-benefits-2026-philippines'),
      "datePublished": blogIso(BLOG_DATES['de-minimis-benefits-2026-philippines'].published),
      "dateModified": blogIso(BLOG_DATES['de-minimis-benefits-2026-philippines'].modified),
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
        "@id": "https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines"
      },
      "keywords": "de minimis benefits 2026 Philippines, RR No. 29-2025, BIR de minimis ceiling, rice subsidy 2026"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines#faq",
      "mainEntity": deMinimisFaqs.map((f) => ({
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
      "@id": "https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://yahshuahris.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://yahshuahris.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "De Minimis Benefits 2026 (RR No. 29-2025)",
          "item": "https://yahshuahris.com/blog/de-minimis-benefits-2026-philippines"
        }
      ]
    }
  ]
};

const DeMinimisBenefitsPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'De Minimis Benefits 2026', content_category: 'blog' }} />
      <DeMinimisBenefitsArticle />
    </>
  );
};

export default DeMinimisBenefitsPage;
