'use strict';

/**
 * Seeds AYSHA sample content and uploads the sample photography to the Media Library.
 *
 *   npm run seed            # seeds only when no projects exist yet
 *   npm run seed -- --force # removes existing sample entries first, then seeds again
 *
 * Runs Strapi in-process (no API token needed). For Strapi Cloud, seed locally and
 * push the result with `npm run strapi transfer` (see STRAPI_SETUP.md).
 */

const fs = require('node:fs');
const path = require('node:path');
const { createStrapi, compileStrapi } = require('@strapi/strapi');
const data = require('./seed-data');

const UPLOAD_DIR = path.join(__dirname, '..', 'data', 'uploads');
const FORCE = process.argv.includes('--force');

const UID = {
  global: 'api::global.global',
  home: 'api::home-page.home-page',
  about: 'api::about-page.about-page',
  projectsPage: 'api::projects-page.projects-page',
  contact: 'api::contact-setting.contact-setting',
  project: 'api::project.project',
};

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const uploadCache = new Map();

async function uploadFile(strapi, fileName, alt) {
  const cacheKey = `${fileName}::${alt}`;
  if (uploadCache.has(cacheKey)) return uploadCache.get(cacheKey);

  const existing = await strapi.db
    .query('plugin::upload.file')
    .findOne({ where: { name: fileName, alternativeText: alt } });

  if (existing) {
    uploadCache.set(cacheKey, existing.id);
    return existing.id;
  }

  const filepath = path.join(UPLOAD_DIR, fileName);
  if (!fs.existsSync(filepath)) throw new Error(`Missing seed image: ${filepath}`);

  const [file] = await strapi
    .plugin('upload')
    .service('upload')
    .upload({
      data: { fileInfo: { name: fileName, alternativeText: alt, caption: alt } },
      files: {
        filepath,
        originalFilename: fileName,
        mimetype: MIME[path.extname(fileName).toLowerCase()] ?? 'application/octet-stream',
        size: fs.statSync(filepath).size,
      },
    });

  uploadCache.set(cacheKey, file.id);
  return file.id;
}

/** Recursively replaces { __media, alt } placeholders with uploaded file ids. */
async function resolveMedia(strapi, value) {
  if (Array.isArray(value)) {
    const out = [];
    for (const item of value) out.push(await resolveMedia(strapi, item));
    return out;
  }
  if (value && typeof value === 'object') {
    if ('__media' in value) return uploadFile(strapi, value.__media, value.alt);
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      if (key === 'coverAlt' || key === 'galleryAlts') continue;
      out[key] = await resolveMedia(strapi, val);
    }
    return out;
  }
  return value;
}

async function upsertSingleType(strapi, uid, raw) {
  const documents = strapi.documents(uid);
  const payload = await resolveMedia(strapi, raw);
  const existing = await documents.findFirst();
  if (existing) {
    await documents.update({ documentId: existing.documentId, data: payload });
    await documents.publish({ documentId: existing.documentId });
  } else {
    await documents.create({ data: payload, status: 'published' });
  }
  strapi.log.info(`[seed] ${uid} ✓`);
}

async function removeAll(strapi, uid) {
  const documents = strapi.documents(uid);
  const all = await documents.findMany({ fields: ['documentId'], limit: 1000 });
  for (const doc of all) await documents.delete({ documentId: doc.documentId });
}

async function seedCollection(strapi, uid, entries, label) {
  const ids = {};
  for (const entry of entries) {
    const payload = await resolveMedia(strapi, entry);
    const created = await strapi.documents(uid).create({ data: payload, status: 'published' });
    ids[entry.slug ?? entry.name] = created.documentId;
  }
  strapi.log.info(`[seed] ${label}: ${entries.length} ✓`);
  return ids;
}

async function seed(strapi) {
  const existingProjects = await strapi.documents(UID.project).count();
  if (existingProjects > 0 && !FORCE) {
    strapi.log.warn('[seed] Content already exists. Re-run with `npm run seed -- --force` to replace it.');
    return;
  }

  if (FORCE) {
    await removeAll(strapi, UID.project);
  }

  await upsertSingleType(strapi, UID.global, data.global);
  await upsertSingleType(strapi, UID.contact, data.contactSetting);
  await upsertSingleType(strapi, UID.home, data.homePage);
  await upsertSingleType(strapi, UID.about, data.aboutPage);
  await upsertSingleType(strapi, UID.projectsPage, data.projectsPage);

  const projectIds = await seedCollection(strapi, UID.project, data.projects, 'projects');

  for (const [slug, related] of Object.entries(data.relatedProjects)) {
    const documentId = projectIds[slug];
    if (!documentId) continue;
    await strapi.documents(UID.project).update({
      documentId,
      data: { relatedProjects: related.map((s) => projectIds[s]).filter(Boolean) },
    });
    await strapi.documents(UID.project).publish({ documentId });
  }
  strapi.log.info('[seed] related projects ✓');
}

async function main() {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  app.log.level = 'info';

  try {
    await seed(app);
    app.log.info('[seed] Done.');
  } catch (error) {
    app.log.error(error);
    process.exitCode = 1;
  } finally {
    await app.destroy();
  }
}

main();
