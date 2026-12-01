import * as migration_20261130_094719_initial from './20261130_094719_initial';
import * as migration_20261201_100758_product_article_details from './20261201_100758_product_article_details';

export const migrations = [
  {
    up: migration_20261130_094719_initial.up,
    down: migration_20261130_094719_initial.down,
    name: '20261130_094719_initial',
  },
  {
    up: migration_20261201_100758_product_article_details.up,
    down: migration_20261201_100758_product_article_details.down,
    name: '20261201_100758_product_article_details'
  },
];
