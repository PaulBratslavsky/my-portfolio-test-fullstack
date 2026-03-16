
const { createStrapi, compileStrapi } = require('@strapi/strapi');
(async () => {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  const contentTypes = Object.keys(app.contentTypes).filter(k => k.startsWith('api::'));
  const data = {};
  for (const uid of contentTypes) {
    const entries = await app.documents(uid).findMany({ status: 'published', populate: '*', limit: 100 });
    data[uid] = entries;
  }
  process.stdout.write(JSON.stringify(data));
  await app.destroy();
})();
