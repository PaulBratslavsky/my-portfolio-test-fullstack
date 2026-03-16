import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::homepage.homepage', {
  config: {
    find: {
      middlewares: ['api::homepage.default-populate'],
    },
    findOne: {
      middlewares: ['api::homepage.default-populate'],
    },
  },
});
