import * as migration_20260823_035004_initial_postgres_schema from './20260823_035004_initial_postgres_schema';
import * as migration_20260823_040000_add_contact_rate_limit from './20260823_040000_add_contact_rate_limit';

export const migrations = [
  {
    up: migration_20260823_035004_initial_postgres_schema.up,
    down: migration_20260823_035004_initial_postgres_schema.down,
    name: '20260823_035004_initial_postgres_schema'
  },
  {
    up: migration_20260823_040000_add_contact_rate_limit.up,
    down: migration_20260823_040000_add_contact_rate_limit.down,
    name: '20260823_040000_add_contact_rate_limit'
  },
];
