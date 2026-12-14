import { Metadata } from 'next';
import RestDayOvertimeRdotArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/RestDayOvertimeRdotArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { rdotFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

const SLUG = 'rest-day-overtime-rdot-computation-philippines';
const URL = `https://yahshuahris.com/blog/${SLUG}`;

export const metadata: Metadata = {
  title: 'RDOT Computation Philippines 2026: Rest Day OT Rate (169%)',
  description: 'RDOT is 169% of the hourly rate: 130% for the rest day times 130% for overtime. Formula, ₱755 examples, monthly-paid rules, and holiday rest days.',
  keywords: 'rdot computation, rdot rate, rdot rate philippines, rd ot computation, rest day ot computation, how to compute rest day ot, rest day overtime 169%, rest day overtime philippines, rd ot rate, Labor Code Article 93',
  openGraph: {
    images: blogCoverImages(SLUG),
    title: 'RDOT Computation in the Philippines (2026): Rest Day Overtime Rate and Examples',
    description: 'Rest day overtime is paid at 169% of the hourly rate. The formula, the rate for every kind of rest day, five worked examples at the NCR minimum, and monthly-paid rules.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES[SLUG].published),
    modifiedTime: blogIso(BLOG_DATES[SLUG].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages(SLUG),
    card: 'summary_large_image',
    title: 'RDOT Computation Philippines 2026: Rest Day OT Rate (169%)',
    description: 'RDOT is hourly rate × 130% × 130% = 169%. Formula, ₱755 examples, and monthly-paid rules.',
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
      "headline": "RDOT Computation in the Philippines (2026): Rest Day Overtime Rate and Examples",
      "description": "RDOT (rest day overtime) is paid at 169% of the hourly rate: 130% for the rest day multiplied by a further 130% for overtime under Labor Code Articles 87 and 93. The first 8 hours on a rest day are paid at 130%. Formula, rates for rest days that are also holidays, five worked examples at the ₱755 NCR minimum, and the monthly-paid factor rules.",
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
      "keywords": "rdot computation, rdot rate, rest day overtime, rest day ot computation, rest day overtime 169%"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": rdotFaqs.map((f) => ({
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
        { "@type": "ListItem", "position": 3, "name": "RDOT Computation in the Philippines (2026)", "item": URL }
      ]
    }
  ]
};

const RestDayOvertimeRdotPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'RDOT Computation in the Philippines (2026)', content_category: 'blog' }} />
      <RestDayOvertimeRdotArticle />
    </>
  );
};

export default RestDayOvertimeRdotPage;
