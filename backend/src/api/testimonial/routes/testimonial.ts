import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::testimonial.testimonial', {
  config: {
    find: {
      middlewares: ['api::testimonial.default-populate'],
    },
    findOne: {
      middlewares: ['api::testimonial.default-populate'],
    },
  },
});
