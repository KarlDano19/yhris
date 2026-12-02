import { Metadata } from 'next';
import Holidays2027Article from "@/components/pages/(un-auth)/(landing-page)/blog/articles/Holidays2027Article";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { holidays2027Faqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: 'Philippine Holidays 2027: Regular, Special Days and Pay Rates',
  description: 'All 2027 Philippine holidays under Proclamation 1427, with DOLE pay rules and what the six Saturday holidays mean for payroll.',
  keywords: 'Philippine holidays 2027, 2027 holidays Philippines, regular holidays 2027, special non-working days 2027, holiday pay 2027, Proclamation 1427, Labor Advisory 17 2026, holiday on Saturday pay Philippines',
  openGraph: {
    images: blogCoverImages('philippine-holidays-2027-regular-special-days-pay'),
    title: 'Philippine Holidays 2027: Every Regular and Special Day, and What Each One Pays',
    description: 'Proclamation 1427 sets 10 regular holidays, 8 special non-working days and 1 special working day for 2027. The full list, the DOLE pay rules, and six holidays that fall on a Saturday.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['philippine-holidays-2027-regular-special-days-pay'].published),
    modifiedTime: blogIso(BLOG_DATES['philippine-holidays-2027-regular-special-days-pay'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('philippine-holidays-2027-regular-special-days-pay'),
    card: 'summary_large_image',
    title: 'Philippine Holidays 2027: Regular, Special Days and Pay Rates',
    description: 'The 2027 holiday list, DOLE pay rules, and what Saturday holidays mean for payroll.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay#article",
      "headline": "Philippine Holidays 2027: Every Regular and Special Day, and What Each One Pays",
      "description": "The 2027 Philippine holidays under Proclamation No. 1427: 10 regular holidays, 8 special non-working days and 1 special working day, the pay rules in DOLE Labor Advisory No. 17, Series of 2026, and what six Saturday holidays mean for payroll.",
      "image": blogCoverUrl('philippine-holidays-2027-regular-special-days-pay'),
      "datePublished": blogIso(BLOG_DATES['philippine-holidays-2027-regular-special-days-pay'].published),
      "dateModified": blogIso(BLOG_DATES['philippine-holidays-2027-regular-special-days-pay'].modified),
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
        "@id": "https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay"
      },
      "keywords": "Philippine holidays 2027, 2027 holidays Philippines, regular holidays 2027, special non-working days 2027, holiday pay 2027, Proclamation 1427"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay#faq",
      "mainEntity": holidays2027Faqs.map((f) => ({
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
      "@id": "https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Philippine Holidays 2027", "item": "https://yahshuahris.com/blog/philippine-holidays-2027-regular-special-days-pay" }
      ]
    }
  ]
};

const Holidays2027Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Philippine Holidays 2027', content_category: 'blog' }} />
      <Holidays2027Article />
    </>
  );
};

export default Holidays2027Page;
