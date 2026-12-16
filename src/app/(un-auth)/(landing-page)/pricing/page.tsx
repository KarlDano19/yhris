import { cookies } from 'next/headers';

import { getIronSession } from 'iron-session';

import Content from '@/components/pages/(un-auth)/(landing-page)/pricing/LpPricingContent';
import PixelEvents from '@/components/PixelEvents';

import { SessionData, sessionOptions } from '@/lib/session';
import { YAHSHUA_PRICING, PRICING_LABELS } from '@/lib/yahshuaPricing';
import { OG_IMAGES, TWITTER_IMAGES } from '@/lib/ogImage';

export const metadata = {
  title: 'YAHSHUA HRIS Pricing: ₱7,000/Month, HRIS Only or With Payroll',
  description: '₱7,000 a month for up to 100 employees. HRIS is free with YAHSHUA One Payroll (₱35,000 one-time setup). HRIS-only has no setup fee. Excludes VAT.',
  openGraph: {
    images: OG_IMAGES,
    title: 'YAHSHUA HRIS Pricing: ₱7,000/Month, HRIS Only or With Payroll',
    description: '₱7,000 a month for up to 100 employees. HRIS is free with YAHSHUA One Payroll (₱35,000 one-time setup). HRIS-only has no setup fee. Excludes VAT.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    images: TWITTER_IMAGES,
    card: 'summary_large_image',
    title: 'YAHSHUA HRIS Pricing: ₱7,000/Month, HRIS Only or With Payroll',
    description: '₱7,000 a month for up to 100 employees. HRIS free with YAHSHUA One Payroll (₱35,000 setup), or HRIS-only with no setup fee.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/pricing'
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
      "description": `All-in-one HR management system for Philippine businesses. Flat pricing starting at ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees. Includes DOLE compliance automation, 201 document management, performance evaluation, and single sign-on with YAHSHUA One Payroll.`,
      "offers": [
        {
          "@type": "Offer",
          "name": "YAHSHUA HRIS with YAHSHUA One Payroll",
          "price": String(YAHSHUA_PRICING.basePrice),
          "priceCurrency": YAHSHUA_PRICING.currency,
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": String(YAHSHUA_PRICING.basePrice),
            "priceCurrency": YAHSHUA_PRICING.currency,
            "unitText": "month"
          },
          "description": `${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees, plus ${PRICING_LABELS.excess} per additional employee per month and a one-time ${PRICING_LABELS.setup} setup fee covering implementation, data migration, and onboarding training. YAHSHUA HRIS is complimentary with a YAHSHUA One Payroll subscription. VAT excluded. No long-term contracts.`,
          "url": "https://yahshuahris.com/pricing"
        },
        {
          "@type": "Offer",
          "name": "YAHSHUA HRIS only",
          "price": String(YAHSHUA_PRICING.basePrice),
          "priceCurrency": YAHSHUA_PRICING.currency,
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": String(YAHSHUA_PRICING.basePrice),
            "priceCurrency": YAHSHUA_PRICING.currency,
            "unitText": "month"
          },
          "description": `For companies that already have a payroll system and only need HRIS: ${PRICING_LABELS.base}/month for up to ${YAHSHUA_PRICING.employeeCap} employees, plus ${PRICING_LABELS.excess} per additional employee per month, with no setup fee. VAT excluded. No long-term contracts.`,
          "url": "https://yahshuahris.com/pricing"
        }
      ],
      "publisher": {
        "@id": "https://yahshuahris.com/#organization"
      }
    }
  ]
};

async function getSession() {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore as any, sessionOptions);
  return session;
}

const PlanPage = async () => {
  const session = await getSession();
  const isLoggedIn = session.isLoggedIn;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Pricing', content_category: 'pricing' }} />
      <Content isLoggedIn={isLoggedIn} />
    </>
  );
};

export default PlanPage;
