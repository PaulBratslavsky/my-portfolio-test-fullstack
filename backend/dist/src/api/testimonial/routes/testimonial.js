"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const strapi_1 = require("@strapi/strapi");
exports.default = strapi_1.factories.createCoreRouter('api::testimonial.testimonial', {
    config: {
        find: {
            middlewares: ['api::testimonial.default-populate'],
        },
        findOne: {
            middlewares: ['api::testimonial.default-populate'],
        },
    },
});
