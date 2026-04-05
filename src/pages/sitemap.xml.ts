import { services } from "../data/services";
import { siteData } from "../data/site";

const staticRoutes = ["/", "/servicos/", "/tecnologias/", "/quem-somos/", "/contato/", "/politica-de-privacidade/"];

export function GET() {
  const urls = [
    ...staticRoutes,
    ...services.map((service) => `/servicos/${service.slug}/`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${`${siteData.siteUrl}${url}`}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
