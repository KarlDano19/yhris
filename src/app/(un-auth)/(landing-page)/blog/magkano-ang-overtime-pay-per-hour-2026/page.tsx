import { Metadata } from 'next';
import OvertimeTaglishArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/OvertimeTaglishArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { overtimeTaglishFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

const SLUG = 'magkano-ang-overtime-pay-per-hour-2026';
const URL = `https://yahshuahris.com/blog/${SLUG}`;

export const metadata: Metadata = {
  title: 'Magkano ang Overtime Pay Per Hour? ₱755 Metro Manila 2026',
  description: 'OT kada oras sa ₱755: ₱117.97 sa ordinaryong araw, ₱159.49 sa rest day, ₱245.38 sa regular holiday. Formula at 6 na halimbawa ayon sa DOLE.',
  keywords: 'magkano ang overtime pay per hour, magkano ang ot per hour, magkano ang ot ng 755, paano mag compute ng overtime pay, overtime pay computation tagalog, ilang percent ang overtime pay, ot rate philippines 2026, magkano ang overtime ngayon, 30% ng 755, Labor Code Article 87',
  openGraph: {
    images: blogCoverImages(SLUG),
    title: 'Magkano ang Overtime Pay Per Hour? Paano Mag-compute (₱755 sa Metro Manila, 2026)',
    description: 'Ang formula, ang OT rate sa bawat uri ng araw, at anim na halimbawa gamit ang ₱755 na minimum wage sa NCR. Ayon sa Labor Code at sa DOLE Handbook.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES[SLUG].published),
    modifiedTime: blogIso(BLOG_DATES[SLUG].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages(SLUG),
    card: 'summary_large_image',
    title: 'Magkano ang Overtime Pay Per Hour? ₱755 Metro Manila 2026',
    description: 'Daily rate ÷ 8 x rate ng araw x oras ng OT. ₱117.97 kada oras sa ordinaryong araw sa ₱755. May halimbawa para sa rest day at holiday.',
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
      "headline": "Magkano ang Overtime Pay Per Hour? Paano Mag-compute (₱755 sa Metro Manila, 2026)",
      "description": "Ang overtime pay ay ang hourly rate (daily rate ÷ 8) na minu-multiply sa rate ng araw: 125% sa ordinaryong araw, 169% sa rest day o special non-working day, at 260% sa regular holiday. Anim na halimbawa gamit ang ₱755 na minimum wage sa NCR.",
      "inLanguage": "tl",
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
      "keywords": "magkano ang overtime pay per hour, overtime pay computation tagalog, ot rate philippines 2026, magkano ang ot ng 755"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": overtimeTaglishFaqs.map((f) => ({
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
        { "@type": "ListItem", "position": 3, "name": "Magkano ang Overtime Pay Per Hour? (2026)", "item": URL }
      ]
    }
  ]
};

const OvertimeTaglishPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Magkano ang Overtime Pay Per Hour? (2026)', content_category: 'blog' }} />
      <OvertimeTaglishArticle />
    </>
  );
};

export default OvertimeTaglishPage;
