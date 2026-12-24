import fs from "fs";
import path from "path";
import { SITE_URL } from "@/lib/seo";
import { getBlogSitemapEntries } from "@/lib/blog";
import { getCourses } from "@/lib/courses";
import { getStaticPageVisibility } from "@/lib/staticPages";

const EXCLUDED_PAGES = new Set(["_app", "_document", "404", "sitemap.xml", "llms.txt"]);
const GATED_PAGES = new Set(["account"]);
// Auth/utility flows — no search value, and each page is also noindex.
const UTILITY_PAGES = new Set(["login", "signup", "forgot-password", "reset-password", "redeem"]);

async function getStaticRoutes() {
  const pagesDir = path.join(process.cwd(), "pages");
  // Pages switched off in /admin/pages 404, so they don't belong in the
  // sitemap (pages not managed there count as on).
  const visibility = await getStaticPageVisibility();

  const topLevelRoutes = fs
    .readdirSync(pagesDir)
    .filter((file) => /\.jsx?$/.test(file))
    .map((file) => file.replace(/\.jsx?$/, ""))
    .filter(
      (name) =>
        !EXCLUDED_PAGES.has(name) &&
        !GATED_PAGES.has(name) &&
        !UTILITY_PAGES.has(name) &&
        visibility[name] !== false
    )
    .map((name) => ({ loc: name === "index" ? "" : `/${name}` }));

  const blogEntries = await getBlogSitemapEntries();
  const blogRoutes = [
    { loc: "/blog" },
    ...blogEntries.map((entry) => ({
      loc: `/blog/${entry.slug}`,
      lastmod: entry.updatedAt || entry.publishedAt,
    })),
  ];

  const courses = await getCourses();
  const courseRoutes = courses
    // micro-learning-team has no standalone /courses/[slug] page — see
    // pages/courses/[slug].jsx, it 404s there and is sold via /micro-learnings.
    .filter((course) => course.type !== "micro-learning-team")
    .map((course) => ({
      loc: `/courses/${course.slug}`,
      lastmod: course.created_at,
    }));

  return [...topLevelRoutes, ...blogRoutes, ...courseRoutes];
}

function buildSitemap(routes) {
  const urls = routes
    .map((route) => {
      const lastmod = route.lastmod
        ? `<lastmod>${new Date(route.lastmod).toISOString().slice(0, 10)}</lastmod>`
        : "";
      return `  <url><loc>${SITE_URL}${route.loc}</loc>${lastmod}</url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

export async function getServerSideProps({ res }) {
  const routes = await getStaticRoutes();

  res.setHeader("Content-Type", "text/xml");
  res.write(buildSitemap(routes));
  res.end();

  return { props: {} };
}

export default function Sitemap() {
  return null;
}
