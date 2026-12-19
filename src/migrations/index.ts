import * as migration_20261218_091942_initial from './20261218_091942_initial';
import * as migration_20261218_094303_fundraising_as_of from './20261218_094303_fundraising_as_of';
import * as migration_20261218_095552_blob_storage_fields from './20261218_095552_blob_storage_fields';
import * as migration_20261218_104330_localized_content_model from './20261218_104330_localized_content_model';
import * as migration_20261219_051746_news_highlights from './20261219_051746_news_highlights';
import * as migration_20261219_054737_remove_import_fields from './20261219_054737_remove_import_fields';

export const migrations = [
  {
    up: migration_20261218_091942_initial.up,
    down: migration_20261218_091942_initial.down,
    name: '20261218_091942_initial',
  },
  {
    up: migration_20261218_094303_fundraising_as_of.up,
    down: migration_20261218_094303_fundraising_as_of.down,
    name: '20261218_094303_fundraising_as_of',
  },
  {
    up: migration_20261218_095552_blob_storage_fields.up,
    down: migration_20261218_095552_blob_storage_fields.down,
    name: '20261218_095552_blob_storage_fields',
  },
  {
    up: migration_20261218_104330_localized_content_model.up,
    down: migration_20261218_104330_localized_content_model.down,
    name: '20261218_104330_localized_content_model',
  },
  {
    up: migration_20261219_051746_news_highlights.up,
    down: migration_20261219_051746_news_highlights.down,
    name: '20261219_051746_news_highlights',
  },
  {
    up: migration_20261219_054737_remove_import_fields.up,
    down: migration_20261219_054737_remove_import_fields.down,
    name: '20261219_054737_remove_import_fields'
  },
];
