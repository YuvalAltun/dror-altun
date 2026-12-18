import * as migration_20261218_091942_initial from './20261218_091942_initial';
import * as migration_20261218_094303_fundraising_as_of from './20261218_094303_fundraising_as_of';

export const migrations = [
  {
    up: migration_20261218_091942_initial.up,
    down: migration_20261218_091942_initial.down,
    name: '20261218_091942_initial',
  },
  {
    up: migration_20261218_094303_fundraising_as_of.up,
    down: migration_20261218_094303_fundraising_as_of.down,
    name: '20261218_094303_fundraising_as_of'
  },
];
