import { siteData } from "../data/site";

export function GET() {
  return new Response(
    ["User-agent: *", "Allow: /", `Sitemap: ${siteData.siteUrl}/sitemap.xml`].join("\n"),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    },
  );
}
