"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const strapi_1 = require("@strapi/strapi");
exports.default = strapi_1.factories.createCoreRouter('api::contact.contact', {
    config: {
        find: {
            middlewares: ['api::contact.default-populate'],
        },
        findOne: {
            middlewares: ['api::contact.default-populate'],
        },
    },
});
