import { Metadata } from 'next';
import LeaveEntitlements2027Article from "@/components/pages/(un-auth)/(landing-page)/blog/articles/LeaveEntitlements2027Article";
import PixelEvents from '@/components/PixelEvents';
import { BLOG_DATES, blogIso } from '@/lib/blogDates';
import { leaveEntitlementsFaqs } from '@/lib/blogFaqs';
import { blogCoverImages, blogCoverTwitterImages, blogCoverUrl } from '@/lib/blogCovers';

export const metadata: Metadata = {
  title: 'Philippine Leave Entitlements 2027: Every Statutory Leave',
  description: 'Service incentive leave, maternity, paternity, solo parent, VAWC and special leave for women: days, eligibility, who pays, and unused leave. Verified December 2026.',
  keywords: 'statutory leave Philippines, leave entitlements Philippines 2027, service incentive leave, maternity leave 105 days RA 11210, paternity leave RA 8187, solo parent leave RA 11861, VAWC leave, special leave for women RA 9710, leave policy Philippines employers',
  openGraph: {
    images: blogCoverImages('philippine-leave-entitlements-2027'),
    title: 'Philippine Leave Entitlements 2027: Every Statutory Leave Employers Must Grant',
    description: 'The days, who qualifies, who pays and what happens to unused days for each statutory leave in the Philippines.',
    type: 'article',
    locale: 'en_US',
    publishedTime: blogIso(BLOG_DATES['philippine-leave-entitlements-2027'].published),
    modifiedTime: blogIso(BLOG_DATES['philippine-leave-entitlements-2027'].modified),
    authors: ['YAHSHUA HRIS Team'],
  },
  twitter: {
    images: blogCoverTwitterImages('philippine-leave-entitlements-2027'),
    card: 'summary_large_image',
    title: 'Philippine Leave Entitlements 2027: Every Statutory Leave',
    description: 'Every statutory leave in the Philippines in one place: service incentive, maternity, paternity, solo parent, VAWC and special leave for women.',
  },
  alternates: {
    canonical: 'https://yahshuahris.com/blog/philippine-leave-entitlements-2027',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://yahshuahris.com/blog/philippine-leave-entitlements-2027#article",
      "headline": "Philippine Leave Entitlements 2027: Every Statutory Leave Employers Must Grant",
      "description": "The statutory leaves Philippine employers must grant in 2027: service incentive leave, maternity, paternity, solo parent, VAWC and special leave for women, with eligibility, pay and treatment of unused days.",
      "image": blogCoverUrl('philippine-leave-entitlements-2027'),
      "datePublished": blogIso(BLOG_DATES['philippine-leave-entitlements-2027'].published),
      "dateModified": blogIso(BLOG_DATES['philippine-leave-entitlements-2027'].modified),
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
        "@id": "https://yahshuahris.com/blog/philippine-leave-entitlements-2027"
      },
      "keywords": "statutory leave Philippines, service incentive leave, maternity leave RA 11210, paternity leave RA 8187, solo parent leave RA 11861"
    },
    {
      "@type": "FAQPage",
      "@id": "https://yahshuahris.com/blog/philippine-leave-entitlements-2027#faq",
      "mainEntity": leaveEntitlementsFaqs.map((f) => ({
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
      "@id": "https://yahshuahris.com/blog/philippine-leave-entitlements-2027#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://yahshuahris.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://yahshuahris.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Leave Entitlements 2027", "item": "https://yahshuahris.com/blog/philippine-leave-entitlements-2027" }
      ]
    }
  ]
};

const LeaveEntitlements2027Page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PixelEvents viewContent={{ content_name: 'Leave Entitlements 2027', content_category: 'blog' }} />
      <LeaveEntitlements2027Article />
    </>
  );
};

export default LeaveEntitlements2027Page;
