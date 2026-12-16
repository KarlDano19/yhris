import { Metadata } from 'next';
import Content from "@/components/pages/(un-auth)/(landing-page)/features/LpFeaturesContent";
import PixelEvents from '@/components/PixelEvents';
import { YAHSHUA_PRICING, PRICING_LABELS } from '@/lib/yahshuaPricing';
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/ogImage';

export const metadata: Metadata = {
  title: 'YAHSHUA HRIS Features: Payroll, 201 Files & DOLE Compliance',
  description: 'See everything YAHSHUA HRIS can do: automated payroll, 201 file management, DOLE compliance, performance evaluations, and payroll integration.',
  keywords: 'yahshua hris features, employee management, job posting, DOLE compliance, performance evaluation, payroll integration, HR automation',
  openGraph: {
    images: OG_IMAGES,
    title: 'YAHSHUA HRIS Features: Payroll, 201 Files & DOLE Compliance',
    description: 'See everything YAHSHUA HRIS can do: automated payroll, 201 file management, DOLE compliance reports, performance evaluations, and more.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    images: TWITTER_IMAGES,
    card: 'summary_large_image',
    title: 'YAHSHUA HRIS Features: Payroll, 201 Files & DOLE Compliance',
    description: 'Automated payroll, 201 file management, DOLE compliance reports, and more. Built for Philippine businesses.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/features'
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://yahshuahris.com/#software",
      "name": "YAHSHUA HRIS",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Human Resource Management",
      "operatingSystem": "Web",
      "url": "https://yahshuahris.com",
      "description": `All-in-one HR management system for Philippine businesses. Includes DOLE compliance automation, 201 document management, multi-platform job posting, performance evaluation, and single sign-on with YAHSHUA One Payroll, which is included. Flat pricing starting at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees.`,
      "offers": {
        "@type": "Offer",
        "price": String(YAHSHUA_PRICING.basePrice),
        "priceCurrency": YAHSHUA_PRICING.currency,
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": String(YAHSHUA_PRICING.basePrice),
          "priceCurrency": YAHSHUA_PRICING.currency,
          "unitText": "month"
        },
        "description": `${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees, plus ${PRICING_LABELS.excess} per additional employee per month and a one-time ${PRICING_LABELS.setup} setup fee. VAT excluded. YAHSHUA One Payroll included. No long-term contracts. HRIS-only subscriptions for companies that already have a payroll system have no setup fee.`,
        "url": "https://yahshuahris.com/pricing"
      },
      "publisher": {
        "@id": "https://yahshuahris.com/#organization"
      },
      "featureList": [
        "DOLE compliance automation (no add-on required)",
        "Employee onboarding and 201 document management",
        "Multi-platform job posting and applicant tracking",
        "Performance evaluation with custom forms",
        "Single sign-on with YAHSHUA One Payroll, with employee data synced into HRIS",
        "Employee self-service portal",
        "Memos and Notice-to-Explain distribution"
      ]
    }
  ]
};

const FeaturesPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Features', content_category: 'features' }} />
      <Content />
    </>
  );
};

export default FeaturesPage;