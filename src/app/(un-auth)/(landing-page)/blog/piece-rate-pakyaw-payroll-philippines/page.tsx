import { Metadata } from 'next';
import PieceRatePakyawPayrollArticle from "@/components/pages/(un-auth)/(landing-page)/blog/articles/PieceRatePakyawPayrollArticle";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { pieceRatePakyawFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

const SLUG = 'piece-rate-pakyaw-payroll-philippines';
const URL = `https://yahshuahris.com/blog/${SLUG}`;

export const metadata: Metadata = {
  title: 'Piece-Rate and Pakyaw Payroll in the Philippines (2026)',
  description: 'Piece-rate and pakyaw workers still get minimum wage and holiday pay. Piece-rate also gets 13th month pay. Formulas, worked examples and the Macasio ruling.',
  keywords: 'piece-rate and pakyaw payroll system philippines, piece rate pay philippines, pakyaw payroll, pakyaw worker benefits, piece rate 13th month pay, piece rate holiday pay computation, workers paid by results philippines, pakyaw vs piece rate, per piece sahod minimum wage',
  openGraph: {
    images: blogCoverImages(SLUG),
    title: 'Piece-Rate and Pakyaw Payroll in the Philippines (2026): Minimum Wage, Holiday Pay and 13th Month',
    description: 'How to check the minimum wage on output pay, compute holiday pay from the last seven workdays, and compute 13th month pay for piece-rate and pakyaw workers.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES[SLUG].published),
    modifiedTime: blogIso(BLOG_DATES[SLUG].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages(SLUG),
    card: 'summary_large_image',
    title: 'Piece-Rate and Pakyaw Payroll in the Philippines (2026)',
    description: 'Piece-rate: 13th month = total output earnings ÷ 12. Holiday pay = average of the last 7 actual workdays. Pakyaw is treated differently for 13th month.',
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
      "headline": "Piece-Rate and Pakyaw Payroll in the Philippines (2026): Minimum Wage, Holiday Pay and 13th Month",
      "description": "Workers paid by the piece or by the job must still receive the regional minimum wage for eight hours. Piece-rate holiday pay is the average of the last seven actual workdays, and 13th month pay is total output earnings divided by 12. Pakyaw workers paid a fixed amount for a specific job are exempt from 13th month pay under David v. Macasio.",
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
      "keywords": "piece-rate and pakyaw payroll philippines, piece rate pay philippines, pakyaw worker benefits, piece rate 13th month pay"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": pieceRatePakyawFaqs.map((f) => ({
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
        { "@type": "ListItem", "position": 3, "name": "Piece-Rate and Pakyaw Payroll in the Philippines (2026)", "item": URL }
      ]
    }
  ]
};

const PieceRatePakyawPayrollPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Piece-Rate and Pakyaw Payroll in the Philippines (2026)', content_category: 'blog' }} />
      <PieceRatePakyawPayrollArticle />
    </>
  );
};

export default PieceRatePakyawPayrollPage;
