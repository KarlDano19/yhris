import { Metadata } from 'next';
import { YAHSHUA_PRICING, PRICING_LABELS } from "@/lib/yahshuaPricing";
import GreatdayAlternativeContent from "@/components/pages/(un-auth)/(landing-page)/greatday-hr-alternative/GreatdayAlternativeContent";
import PixelEvents from '@/components/PixelEvents';
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/ogImage';

export const metadata: Metadata = {
  title: 'GreatDay HR Alternative: YAHSHUA HRIS for Philippine SMEs',
  description: 'Looking for a GreatDay HR alternative? YAHSHUA HRIS bundles recruitment, performance management, and DOLE compliance at one flat rate.',
  keywords: 'greatday hr alternative, switch from greatday hr, hris alternative philippines, greatday hr competitor',
  openGraph: {
    images: OG_IMAGES,
    title: 'GreatDay HR Alternative: YAHSHUA HRIS',
    description: 'No add-on fees for recruitment or performance, guided DOLE compliance included. See why Philippine SMEs choose YAHSHUA HRIS over GreatDay HR.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    images: TWITTER_IMAGES,
    card: 'summary_large_image',
    title: 'GreatDay HR Alternative: YAHSHUA HRIS',
    description: 'A GreatDay HR alternative built for Philippine SMEs: one flat rate, nothing unbundled.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/greatday-hr-alternative'
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://yahshuahris.com/greatday-hr-alternative#webpage",
      "name": "GreatDay HR Alternative: YAHSHUA HRIS for Philippine SMEs",
      "description": `YAHSHUA HRIS as a GreatDay HR alternative for Philippine SMEs: flat pricing at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees, and recruitment, performance management, and DOLE compliance included at no extra cost.`,
      "url": "https://yahshuahris.com/greatday-hr-alternative",
      "dateModified": "2026-08-14T00:00:00.000Z",
      "publisher": {
        "@id": "https://yahshuahris.com/#organization"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/greatday-hr-alternative#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a good alternative to GreatDay HR for Philippine SMEs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `YAHSHUA HRIS is a GreatDay HR alternative built for Philippine SMEs. It uses flat pricing at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees, and includes recruitment, performance management, and a guided DOLE compliance module in every plan at no extra cost.`
          }
        },
        {
          "@type": "Question",
          "name": "How do I switch from GreatDay HR to YAHSHUA HRIS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `YAHSHUA HRIS charges a one-time ${PRICING_LABELS.setup} setup fee that covers data migration, implementation, and dedicated onboarding training, bringing employee records and attendance history over during setup. There is no long-term contract after that.`
          }
        },
        {
          "@type": "Question",
          "name": "Why do businesses look for a GreatDay HR alternative?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Common reasons include GreatDay HR selling recruitment and performance management as paid add-ons rather than including them in its base package, per-employee pricing on a Basic Starter Package sold as a 50-license bundle, and the lack of a published guided DOLE reporting module for company registration, work accident reports, and the OSH program."
          }
        }
      ]
    }
  ]
};

export default function GreatdayAlternative() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'GreatDay HR Alternative', content_category: 'alternative' }} />
      <GreatdayAlternativeContent />
    </>
  );
}
