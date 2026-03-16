"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (config, { strapi }) => {
    return async (ctx, next) => {
        if (!ctx.query.populate) {
            ctx.query.populate = {
                "avatar": {
                    "fields": [
                        "name",
                        "alternativeText",
                        "url",
                        "formats"
                    ]
                },
                "resumeFile": {
                    "fields": [
                        "name",
                        "url"
                    ]
                },
                "socialLinks": {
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
