import type { Core } from '@strapi/strapi';

/**
 * Content types the public website is allowed to read.
 * Contact submissions are intentionally absent: they are never public.
 */
const PUBLIC_READ_PERMISSIONS: Record<string, string[]> = {
  'api::global.global': ['find'],
  'api::home-page.home-page': ['find'],
  'api::about-page.about-page': ['find'],
  'api::projects-page.projects-page': ['find'],
  'api::contact-setting.contact-setting': ['find'],
  'api::project.project': ['find', 'findOne'],
};

const FORBIDDEN_PUBLIC_ACTIONS = [
  'api::contact-submission.contact-submission.create',
  'api::contact-submission.contact-submission.find',
  'api::contact-submission.contact-submission.findOne',
  'api::contact-submission.contact-submission.update',
  'api::contact-submission.contact-submission.delete',
];

async function syncPublicPermissions(strapi: Core.Strapi) {
  const role = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } });

  if (!role) return;

  const permissionQuery = strapi.db.query('plugin::users-permissions.permission');

  for (const [uid, actions] of Object.entries(PUBLIC_READ_PERMISSIONS)) {
    for (const action of actions) {
      const actionId = `${uid}.${action}`;
      const existing = await permissionQuery.findOne({ where: { action: actionId, role: role.id } });
      if (!existing) {
        await permissionQuery.create({ data: { action: actionId, role: role.id } });
      }
    }
  }

  await permissionQuery.deleteMany({
    where: { action: { $in: FORBIDDEN_PUBLIC_ACTIONS }, role: role.id },
  });
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    if (process.env.SKIP_PUBLIC_PERMISSIONS_SYNC === 'true') return;
    await syncPublicPermissions(strapi);
  },
};
