import * as migration_20260817_073517 from './20260817_073517';
import * as migration_20260817_080519_add_sitesettings_and_greeting from './20260817_080519_add_sitesettings_and_greeting';

export const migrations = [
  {
    up: migration_20260817_073517.up,
    down: migration_20260817_073517.down,
    name: '20260817_073517',
  },
  {
    up: migration_20260817_080519_add_sitesettings_and_greeting.up,
    down: migration_20260817_080519_add_sitesettings_and_greeting.down,
    name: '20260817_080519_add_sitesettings_and_greeting'
  },
];
