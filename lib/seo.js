export const SITE_URL = "https://loxygen.world";
export const SITE_NAME = "Loxygen Academy";

// E-learning lives on the separate academy platform. /e-learning itself is
// only a redirect there now (next.config.mjs has its own copy of this URL).
export const ELEARNING_URL = "https://academy.loxygen.world/academy/#e-learning";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-port.jpg`;

// Loxygen's LinkedIn company page — the organization's sameAs, so Google and
// AI assistants can tie the site to the same entity on LinkedIn.
export const LINKEDIN_URL = "https://www.linkedin.com/company/loxygen-virtual-logistics-manager/";

// Stable @id for the Organization node rendered on every page by _app.js.
// Every other schema block points at this id instead of redefining the
// organization, so search engines read them all as one entity.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
