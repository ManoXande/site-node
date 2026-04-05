import type { ServiceItem } from "./services";
import { siteData } from "./site";

const siteUrl = siteData.siteUrl;
const logoUrl = `${siteUrl}/assets/logo/marca-principal-1.png`;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteData.name,
  alternateName: siteData.legalName,
  description: siteData.summary,
  url: siteUrl,
  telephone: `+55-${siteData.phoneDisplay.replace(/\D/g, "")}`,
  email: siteData.email,
  image: logoUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Avenida Fernando Machado, 203, Sala 01, Centro",
    addressLocality: "Chapeco",
    addressRegion: "SC",
    postalCode: "89802-111",
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "Country",
    name: "Brasil",
  },
  sameAs: [siteData.instagram],
};

export function buildServiceSchema(service: ServiceItem) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: `${service.name} | Autha Engenharia e Mapeamento`,
    description: service.summary,
    provider: {
      "@type": "LocalBusiness",
      name: siteData.name,
      url: siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    brand: siteData.name,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "BRL",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [serviceSchema, faqSchema];
}
