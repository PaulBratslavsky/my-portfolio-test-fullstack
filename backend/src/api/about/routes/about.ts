import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::about.about', {
  config: {
    find: {
      middlewares: ['api::about.default-populate'],
    },
    findOne: {
      middlewares: ['api::about.default-populate'],
    },
  },
});
