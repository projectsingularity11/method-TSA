const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const candidate =
  process.env.METHOD_SITE_ORIGIN ?? (domain ? "https://" + domain : undefined);
export const siteOrigin = candidate ? new URL(candidate).origin : undefined;
