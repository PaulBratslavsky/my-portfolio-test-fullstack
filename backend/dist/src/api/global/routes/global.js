"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const strapi_1 = require("@strapi/strapi");
exports.default = strapi_1.factories.createCoreRouter('api::global.global', {
    config: {
        find: {
            middlewares: ['api::global.default-populate'],
        },
        findOne: {
            middlewares: ['api::global.default-populate'],
        },
    },
});
