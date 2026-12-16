import { Metadata } from 'next';
import { YAHSHUA_PRICING, PRICING_LABELS } from "@/lib/yahshuaPricing";
import CompetitorsContent from "@/components/pages/(un-auth)/(landing-page)/competitors/CompetitorsContent";
import PixelEvents from '@/components/PixelEvents';
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/ogImage';

export const metadata: Metadata = {
  title: 'YAHSHUA HRIS vs Other HR Software in the Philippines',
  description: 'Compare YAHSHUA HRIS to Sprout, GreatDay HR, and other Philippine HR software on pricing, DOLE compliance, and features.',
  keywords: 'hris comparison philippines, hr software comparison, yahshua hris competitors, best hris philippines',
  openGraph: {
    images: OG_IMAGES,
    title: 'How YAHSHUA HRIS Compares to Other HR Software',
    description: 'Transparent feature and pricing comparisons between YAHSHUA HRIS and other HR software options in the Philippines.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    images: TWITTER_IMAGES,
    card: 'summary_large_image',
    title: 'How YAHSHUA HRIS Compares',
    description: 'HR software comparisons for Philippine businesses.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/how-we-compare'
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://yahshuahris.com/how-we-compare#webpage",
      "name": "How YAHSHUA HRIS Compares to Other HR Software in the Philippines",
      "description": "Feature comparison between YAHSHUA HRIS and other HR software options for Philippine businesses. YAHSHUA HRIS includes a guided DOLE compliance module, published flat pricing, and a complete hiring-to-offboarding workflow in one plan.",
      "url": "https://yahshuahris.com/how-we-compare",
      "dateModified": "2026-09-24T00:00:00.000Z",
      "publisher": {
        "@id": "https://yahshuahris.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/how-we-compare#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What makes YAHSHUA HRIS different from other HR software in the Philippines?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `YAHSHUA HRIS includes a guided DOLE compliance module in every plan, covering company registration, OSH reports, annual medical reports, and mandatory DOLE filings, with no add-on required. It also includes multi-platform job posting to LinkedIn, Facebook, and YAHSHUA Jobs; applicant history and candidate pools; and flat pricing at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees with YAHSHUA One Payroll included. Many Philippine HR platforms sell compliance and recruitment as separate modules or products and do not publish pricing.`
          }
        },
        {
          "@type": "Question",
          "name": "Does YAHSHUA HRIS charge per employee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Not for the first ${YAHSHUA_PRICING.employeeCap} employees. YAHSHUA HRIS charges a flat ${PRICING_LABELS.base}/month (VAT excluded) for up to ${YAHSHUA_PRICING.employeeCap} employees, with YAHSHUA One Payroll included. Beyond ${YAHSHUA_PRICING.employeeCap}, each additional employee adds ${PRICING_LABELS.excess} per month. There is a one-time ${PRICING_LABELS.setup} setup fee covering implementation, data migration, and training. HRIS-only subscriptions for companies that already have a payroll system have no setup fee. Most competing HR platforms in the Philippines charge per employee from the first seat, which makes costs difficult to predict as headcount grows.`
          }
        },
        {
          "@type": "Question",
          "name": "What HR software in the Philippines includes DOLE compliance?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Several Philippine HR platforms offer DOLE compliance tools. YAHSHUA HRIS includes a guided DOLE module in every plan as a built-in feature, not an add-on, covering DOLE log books, company registration, work accident reports, annual medical reports, the Occupational Safety and Health (OSH) program, and annual safety reports. Some other platforms offer DOLE compliance as a separate module or product."
          }
        },
        {
          "@type": "Question",
          "name": "Can YAHSHUA HRIS handle hiring and recruitment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. YAHSHUA HRIS includes multi-platform job posting across LinkedIn, Facebook, and YAHSHUA Jobs from a single dashboard. It has a centralized applicant tracking system, applicant history and candidate pools, and a complete hiring-to-offboarding workflow covering onboarding, training, performance, and separation. Job posting and applicant screening are included in the same plan price, not sold as a separate recruitment product."
          }
        }
      ]
    }
  ]
};

export default function HowWeCompare() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'How We Compare', content_category: 'comparison' }} />
      <CompetitorsContent />
    </>
  );
}
