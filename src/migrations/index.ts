import * as migration_20261211_213545_initial from './20261211_213545_initial';
import * as migration_20261214_034900_blob_object_key from './20261214_034900_blob_object_key';

export const migrations = [
  {
    up: migration_20261211_213545_initial.up,
    down: migration_20261211_213545_initial.down,
    name: '20261211_213545_initial',
  },
  {
    up: migration_20261214_034900_blob_object_key.up,
    down: migration_20261214_034900_blob_object_key.down,
    name: '20261214_034900_blob_object_key'
  },
];
