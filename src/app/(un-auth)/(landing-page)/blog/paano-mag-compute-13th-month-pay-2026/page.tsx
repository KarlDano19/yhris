import { Metadata } from 'next';
import ThirteenthMonthTaglishArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/ThirteenthMonthTaglishArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { thirteenthMonthTaglishFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: 'Paano Mag-compute ng 13th Month Pay 2026: 6 Halimbawa',
  description: 'Kabuuang basic salary na kinita ÷ 12. 6 na halimbawa: bagong hire, may unpaid leave, daily-paid, nag-resign. Deadline Dec 24, 2026 ayon sa DOLE.',
  keywords: 'paano mag compute ng 13th month pay, paano mag compute ng 13th month pay 2026, 13th month pay computation tagalog, magkano ang 13th month pay ko, 13th month pay bagong hire, 13th month pay nag-resign, 13th month pay unpaid leave, Labor Advisory 21 2026',
  openGraph: {
    images: blogCoverImages('paano-mag-compute-13th-month-pay-2026'),
    title: 'Paano Mag-compute ng 13th Month Pay 2026: 6 na Halimbawa, Mula Bagong Hire Hanggang Nag-resign',
    description: 'Ang formula, ang anim na halimbawa ayon sa sitwasyon mo, at kung ano ang kasama at hindi kasama sa basic salary. Deadline: December 24, 2026.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['paano-mag-compute-13th-month-pay-2026'].published),
    modifiedTime: blogIso(BLOG_DATES['paano-mag-compute-13th-month-pay-2026'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('paano-mag-compute-13th-month-pay-2026'),
    card: 'summary_large_image',
    title: 'Paano Mag-compute ng 13th Month Pay 2026: 6 Halimbawa',
    description: 'Kabuuang basic salary na kinita ÷ 12, bayad bago o sa December 24, 2026. May halimbawa para sa bagong hire, unpaid leave at nag-resign.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026#article",
      "headline": "Paano Mag-compute ng 13th Month Pay 2026: 6 na Halimbawa, Mula Bagong Hire Hanggang Nag-resign",
      "description": "Ang 13th month pay ay ang kabuuang basic salary na kinita mula January 1 hanggang December 31, hinati sa 12, at dapat bayad bago o sa December 24, 2026. Anim na halimbawa ayon sa sitwasyon ng empleyado.",
      "inLanguage": "tl",
      "image": blogCoverUrl('paano-mag-compute-13th-month-pay-2026'),
      "datePublished": blogIso(BLOG_DATES['paano-mag-compute-13th-month-pay-2026'].published),
      "dateModified": blogIso(BLOG_DATES['paano-mag-compute-13th-month-pay-2026'].modified),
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
        "@id": "https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026"
      },
      "keywords": "paano mag compute ng 13th month pay, 13th month pay computation tagalog, 13th month pay 2026, Labor Advisory 21 2026"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026#faq",
      "mainEntity": thirteenthMonthTaglishFaqs.map((f) => ({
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
      "@id": "https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Paano Mag-compute ng 13th Month Pay 2026", "item": "https://yahshuahris.com/blog/paano-mag-compute-13th-month-pay-2026" }
      ]
    }
  ]
};

const ThirteenthMonthTaglishPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Paano Mag-compute ng 13th Month Pay 2026', content_category: 'blog' }} />
      <ThirteenthMonthTaglishArticle />
    </>
  );
};

export default ThirteenthMonthTaglishPage;
