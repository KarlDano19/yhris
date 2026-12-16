import { Metadata } from 'next';
import { YAHSHUA_PRICING, PRICING_LABELS } from "@/lib/yahshuaPricing";
import VsGreatdayContent from "@/components/pages/(un-auth)/(landing-page)/vs-greatday/VsGreatdayContent";
import PixelEvents from '@/components/PixelEvents';
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/ogImage';

export const metadata: Metadata = {
  title: 'YAHSHUA HRIS vs GreatDay HR: Which Is Right for You?',
  description: 'Compare YAHSHUA HRIS and GreatDay HR side by side. See how recruitment, performance management, DOLE compliance, and pricing stack up for Philippine SMEs.',
  keywords: 'yahshua hris vs greatday hr, greatday hr alternative, hris comparison philippines, hr software philippines',
  openGraph: {
    images: OG_IMAGES,
    title: 'YAHSHUA HRIS vs GreatDay HR',
    description: 'Compare YAHSHUA HRIS and GreatDay HR on features, pricing, and DOLE compliance. Built for Philippine businesses.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    images: TWITTER_IMAGES,
    card: 'summary_large_image',
    title: 'YAHSHUA HRIS vs GreatDay HR',
    description: 'Side-by-side comparison of YAHSHUA HRIS and GreatDay HR for Philippine businesses.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/vs-greatday'
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://yahshuahris.com/vs-greatday#webpage",
      "name": "YAHSHUA HRIS vs GreatDay HR: Side-by-Side Comparison",
      "description": `Feature and pricing comparison between YAHSHUA HRIS and GreatDay HR for Philippine businesses. YAHSHUA includes multi-platform job posting, performance management, and DOLE compliance automation in every plan, with flat pricing at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees.`,
      "url": "https://yahshuahris.com/vs-greatday",
      "dateModified": "2026-08-14T00:00:00.000Z",
      "publisher": {
        "@id": "https://yahshuahris.com/#organization"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "YAHSHUA HRIS",
          "url": "https://yahshuahris.com"
        },
        {
          "@type": "SoftwareApplication",
          "name": "GreatDay HR"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/vs-greatday#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the main difference between YAHSHUA HRIS and GreatDay HR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `YAHSHUA HRIS includes multi-platform job posting (LinkedIn, Facebook, YAHSHUA Jobs), performance management, and a guided DOLE module in every plan at no extra cost. GreatDay HR lists recruitment and performance management as paid add-ons on top of its base package. YAHSHUA also uses flat pricing at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees (plus a ${PRICING_LABELS.setup} one-time setup fee), while GreatDay HR's Basic Starter Package is PHP 77 per employee per month, sold as a 50-license bundle.`
          }
        },
        {
          "@type": "Question",
          "name": "Does GreatDay HR include DOLE compliance automation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GreatDay HR automates BIR, SSS, PhilHealth, and Pag-IBIG payroll compliance, including Alphalist and BIR 2316 generation. It does not publish a dedicated guided DOLE reporting module covering company registration, work accident reports, or the OSH program the way YAHSHUA HRIS does. YAHSHUA's DOLE Module includes these reports in every plan with no add-on required."
          }
        },
        {
          "@type": "Question",
          "name": "How does YAHSHUA HRIS pricing compare to GreatDay HR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `YAHSHUA HRIS starts at ${PRICING_LABELS.base}/month flat for up to ${YAHSHUA_PRICING.employeeCap} employees, plus a one-time ${PRICING_LABELS.setup} setup fee, with recruitment, performance management, the DOLE module, and payroll included. GreatDay HR's Basic Starter Package is PHP 77 per employee per month, sold as a 50-license bundle (about PHP 3,850/month as of November 2026), with recruitment and performance management as paid add-ons. For small teams that only need core HR and payroll, GreatDay's base package can cost less; YAHSHUA's flat rate covers more modules and stays fixed up to ${YAHSHUA_PRICING.employeeCap} employees.`
          }
        },
        {
          "@type": "Question",
          "name": "Which HR software is better for Philippine SMEs: YAHSHUA HRIS or GreatDay HR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "GreatDay HR is a strong option for frontline teams that need facial recognition biometric attendance. YAHSHUA HRIS is a better fit for Philippine SMEs that want recruitment, performance management, and guided DOLE compliance included in one flat monthly rate without add-on fees."
          }
        }
      ]
    }
  ]
};

export default function VsGreatday() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'YAHSHUA vs GreatDay', content_category: 'comparison' }} />
      <VsGreatdayContent />
    </>
  );
}
