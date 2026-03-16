"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (config, { strapi }) => {
    return async (ctx, next) => {
        if (!ctx.query.populate) {
            ctx.query.populate = {
                "coverImage": {
                    "fields": [
                        "name",
                        "alternativeText",
                        "url",
                        "formats"
                    ]
                },
                "gallery": {
                    "fields": [
                        "name",
                        "alternativeText",
                        "url",
                        "formats"
                    ]
                },
                "category": {
                    "fields": [
                        "name",
                        "slug"
                    ]
                },
                "technologies": {
                    "populate": "*"
                },
                "seo": {
                    "populate": {
                        "shareImage": {
                            "fields": [
                                "name",
                                "alternativeText",
                                "url",
                                "formats"
                            ]
                        }
                    }
                }
            };
        }
        await next();
    };
};
