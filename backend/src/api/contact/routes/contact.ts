import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::contact.contact', {
  config: {
    find: {
      middlewares: ['api::contact.default-populate'],
    },
    findOne: {
      middlewares: ['api::contact.default-populate'],
    },
  },
});
