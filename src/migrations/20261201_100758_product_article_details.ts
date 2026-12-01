import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`products_info\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_info_order_idx\` ON \`products_info\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_info_parent_id_idx\` ON \`products_info\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_gallery\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_gallery_order_idx\` ON \`products_gallery\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_gallery_parent_id_idx\` ON \`products_gallery\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`products_gallery_image_idx\` ON \`products_gallery\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`products_packs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`size\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_packs_order_idx\` ON \`products_packs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_packs_parent_id_idx\` ON \`products_packs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_accordions_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products_accordions\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_accordions_items_order_idx\` ON \`products_accordions_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_accordions_items_parent_id_idx\` ON \`products_accordions_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_accordions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_accordions_order_idx\` ON \`products_accordions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_accordions_parent_id_idx\` ON \`products_accordions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_usage_table_cells\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products_usage_table\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_usage_table_cells_order_idx\` ON \`products_usage_table_cells\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_usage_table_cells_parent_id_idx\` ON \`products_usage_table_cells\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products_usage_table\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_usage_table_order_idx\` ON \`products_usage_table\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_usage_table_parent_id_idx\` ON \`products_usage_table\` (\`_parent_id\`);`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text DEFAULT 'Công ty Cổ phần Phân Bón Miền Nam – Nâng tầm nông sản Việt' NOT NULL,
  	\`description\` text NOT NULL,
  	\`og_image_id\` integer,
  	\`favicon_id\` integer,
  	\`logo_id\` integer NOT NULL,
  	\`vinachem_strip_id\` integer,
  	\`cta_email\` text DEFAULT 'lienhe@phanbonmiennam.com.vn',
  	\`cta_phone\` text DEFAULT '02838325889',
  	\`cta_zalo\` text DEFAULT 'https://zalo.me/3442510790715232821',
  	\`chat_href\` text DEFAULT '/ho-tro',
  	\`scan_title\` text DEFAULT 'Đưa camera vào mã QR trên bao bì sản phẩm',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`favicon_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`vinachem_strip_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "title", "description", "og_image_id", "favicon_id", "logo_id", "vinachem_strip_id", "cta_email", "cta_phone", "cta_zalo", "chat_href", "scan_title", "updated_at", "created_at") SELECT "id", "title", "description", "og_image_id", "favicon_id", "logo_id", "vinachem_strip_id", "cta_email", "cta_phone", "cta_zalo", "chat_href", "scan_title", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_favicon_idx\` ON \`site_settings\` (\`favicon_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_vinachem_strip_idx\` ON \`site_settings\` (\`vinachem_strip_id\`);`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`group_label\` text;`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`usage_title\` text DEFAULT 'Hướng dẫn sử dụng';`)
  await db.run(sql`ALTER TABLE \`products\` ADD \`usage_note\` text;`)
  await db.run(sql`ALTER TABLE \`news\` ADD \`body\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`products_info\`;`)
  await db.run(sql`DROP TABLE \`products_gallery\`;`)
  await db.run(sql`DROP TABLE \`products_packs\`;`)
  await db.run(sql`DROP TABLE \`products_accordions_items\`;`)
  await db.run(sql`DROP TABLE \`products_accordions\`;`)
  await db.run(sql`DROP TABLE \`products_usage_table_cells\`;`)
  await db.run(sql`DROP TABLE \`products_usage_table\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_site_settings\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text DEFAULT 'Công ty Cổ phần Phân Bón Miền Nam – Nâng tầm nông sản Việt' NOT NULL,
  	\`description\` text NOT NULL,
  	\`og_image_id\` integer,
  	\`favicon_id\` integer,
  	\`logo_id\` integer NOT NULL,
  	\`vinachem_strip_id\` integer,
  	\`cta_email\` text DEFAULT 'lienhe@phanbonmiennam.com.vn',
  	\`cta_phone\` text DEFAULT '02838325889',
  	\`cta_zalo\` text DEFAULT 'https://zalo.me/3442510790715232821',
  	\`chat_href\` text DEFAULT 'https://phanbonmiennam.com.vn/ho-tro',
  	\`scan_title\` text DEFAULT 'Đưa camera vào mã QR trên bao bì sản phẩm',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`favicon_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`vinachem_strip_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`INSERT INTO \`__new_site_settings\`("id", "title", "description", "og_image_id", "favicon_id", "logo_id", "vinachem_strip_id", "cta_email", "cta_phone", "cta_zalo", "chat_href", "scan_title", "updated_at", "created_at") SELECT "id", "title", "description", "og_image_id", "favicon_id", "logo_id", "vinachem_strip_id", "cta_email", "cta_phone", "cta_zalo", "chat_href", "scan_title", "updated_at", "created_at" FROM \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`ALTER TABLE \`__new_site_settings\` RENAME TO \`site_settings\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_favicon_idx\` ON \`site_settings\` (\`favicon_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_vinachem_strip_idx\` ON \`site_settings\` (\`vinachem_strip_id\`);`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`group_label\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`usage_title\`;`)
  await db.run(sql`ALTER TABLE \`products\` DROP COLUMN \`usage_note\`;`)
  await db.run(sql`ALTER TABLE \`news\` DROP COLUMN \`body\`;`)
}
