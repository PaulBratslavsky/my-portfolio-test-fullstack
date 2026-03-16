"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = require("fs");
exports.default = {
    register() { },
    async bootstrap({ strapi }) {
        // Auto-create an API token on first boot and write it to a known file
        // so the Ocyris agent can read it without REST API calls
        const tokenFile = '/home/user/backend/.api-token';
        if ((0, fs_1.existsSync)(tokenFile))
            return;
        try {
            const token = await strapi.service('admin::api-token').create({
                name: 'Ocyris Builder',
                description: 'Auto-generated full-access token for Ocyris',
                type: 'full-access',
                lifespan: null,
            });
            (0, fs_1.writeFileSync)(tokenFile, token.accessKey, 'utf-8');
            strapi.log.info(`[ocyris] API token created and saved to ${tokenFile}`);
        }
        catch (err) {
            strapi.log.error('[ocyris] Failed to create API token:', err);
        }
    },
};
