import type { Core } from '@strapi/strapi';
import { writeFileSync, existsSync } from 'fs';

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Auto-create an API token on first boot and write it to a known file
    // so the Ocyris agent can read it without REST API calls
    const tokenFile = '/home/user/backend/.api-token';
    if (existsSync(tokenFile)) return;

    try {
      const token = await strapi.service('admin::api-token').create({
        name: 'Ocyris Builder',
        description: 'Auto-generated full-access token for Ocyris',
        type: 'full-access',
        lifespan: null,
      });
      writeFileSync(tokenFile, token.accessKey, 'utf-8');
      strapi.log.info(`[ocyris] API token created and saved to ${tokenFile}`);
    } catch (err) {
      strapi.log.error('[ocyris] Failed to create API token:', err);
    }
  },
};
