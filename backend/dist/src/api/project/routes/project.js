"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const strapi_1 = require("@strapi/strapi");
exports.default = strapi_1.factories.createCoreRouter('api::project.project', {
    config: {
        find: {
            middlewares: ['api::project.default-populate'],
        },
        findOne: {
            middlewares: ['api::project.default-populate'],
        },
    },
});
