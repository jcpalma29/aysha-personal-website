import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // Public origin (e.g. https://aysha-strapi.onrender.com); used for absolute admin and API URLs.
  url: env('PUBLIC_URL', ''),
  // Behind a TLS-terminating proxy (Render), trust X-Forwarded-* so cookies are marked secure
  // and rate limiting sees the real client IP instead of the proxy's.
  proxy: { koa: env.bool('IS_PROXIED', false) },
  app: {
    keys: env.array('APP_KEYS')!,
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
