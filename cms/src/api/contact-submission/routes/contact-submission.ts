import { factories } from '@strapi/strapi';

/**
 * Only `create` is exposed over REST. Submissions are written by the Next.js
 * server with a restricted API token and are never readable through the API.
 */
export default factories.createCoreRouter('api::contact-submission.contact-submission', {
  only: ['create'],
});
