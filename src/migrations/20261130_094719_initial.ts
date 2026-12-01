import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE TABLE \`products_rows\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`k\` text NOT NULL,
  	\`v\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_rows_order_idx\` ON \`products_rows\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`products_rows_parent_id_idx\` ON \`products_rows\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`products\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`line1\` text NOT NULL,
  	\`line2\` text,
  	\`slug\` text NOT NULL,
  	\`image_id\` integer,
  	\`alt\` text,
  	\`brand\` text DEFAULT 'phan-bon-mien-nam',
  	\`in_main_list\` integer DEFAULT true,
  	\`sort_order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`products_slug_idx\` ON \`products\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`products_image_idx\` ON \`products\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`products_updated_at_idx\` ON \`products\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`products_created_at_idx\` ON \`products\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`products_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`product_categories_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`product_categories_id\`) REFERENCES \`product_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`products_rels_order_idx\` ON \`products_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_parent_idx\` ON \`products_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_path_idx\` ON \`products_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`products_rels_product_categories_id_idx\` ON \`products_rels\` (\`product_categories_id\`);`)
  await db.run(sql`CREATE TABLE \`product_categories\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`parent_id\` integer,
  	\`order\` numeric DEFAULT 0,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`product_categories\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`product_categories_slug_idx\` ON \`product_categories\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`product_categories_parent_idx\` ON \`product_categories\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`product_categories_updated_at_idx\` ON \`product_categories\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`product_categories_created_at_idx\` ON \`product_categories\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`news\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`slug\` text NOT NULL,
  	\`group\` text DEFAULT 'nha-nong' NOT NULL,
  	\`date\` text,
  	\`image_id\` integer,
  	\`excerpt\` text,
  	\`external_href\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`news_slug_idx\` ON \`news\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`news_image_idx\` ON \`news\` (\`image_id\`);`)
  await db.run(sql`CREATE INDEX \`news_updated_at_idx\` ON \`news\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`news_created_at_idx\` ON \`news\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`contact_messages\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`tel\` text NOT NULL,
  	\`subject\` text,
  	\`message\` text NOT NULL,
  	\`handled\` integer DEFAULT false,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_messages_updated_at_idx\` ON \`contact_messages\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`contact_messages_created_at_idx\` ON \`contact_messages\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`subscribers\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`email\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`subscribers_email_idx\` ON \`subscribers\` (\`email\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_updated_at_idx\` ON \`subscribers\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`subscribers_created_at_idx\` ON \`subscribers\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	\`media_id\` integer,
  	\`products_id\` integer,
  	\`product_categories_id\` integer,
  	\`news_id\` integer,
  	\`contact_messages_id\` integer,
  	\`subscribers_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`product_categories_id\`) REFERENCES \`product_categories\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`contact_messages_id\`) REFERENCES \`contact_messages\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`subscribers_id\`) REFERENCES \`subscribers\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_products_id_idx\` ON \`payload_locked_documents_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_product_categories_id_idx\` ON \`payload_locked_documents_rels\` (\`product_categories_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_news_id_idx\` ON \`payload_locked_documents_rels\` (\`news_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_contact_messages_id_idx\` ON \`payload_locked_documents_rels\` (\`contact_messages_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_subscribers_id_idx\` ON \`payload_locked_documents_rels\` (\`subscribers_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`site_settings_group_logos\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`site_settings_group_logos_order_idx\` ON \`site_settings_group_logos\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_group_logos_parent_id_idx\` ON \`site_settings_group_logos\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_group_logos_image_idx\` ON \`site_settings_group_logos\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`site_settings\` (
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
  await db.run(sql`CREATE INDEX \`site_settings_og_image_idx\` ON \`site_settings\` (\`og_image_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_favicon_idx\` ON \`site_settings\` (\`favicon_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_logo_idx\` ON \`site_settings\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`site_settings_vinachem_strip_idx\` ON \`site_settings\` (\`vinachem_strip_id\`);`)
  await db.run(sql`CREATE TABLE \`header_nav_items_children\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header_nav_items\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_nav_items_children_order_idx\` ON \`header_nav_items_children\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_nav_items_children_parent_id_idx\` ON \`header_nav_items_children\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header_nav_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`header\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`header_nav_items_order_idx\` ON \`header_nav_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`header_nav_items_parent_id_idx\` ON \`header_nav_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`header\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`search_placeholder\` text DEFAULT 'Tìm kiếm',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
  await db.run(sql`CREATE TABLE \`footer_company_lines_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_company_lines\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_company_lines_items_order_idx\` ON \`footer_company_lines_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_company_lines_items_parent_id_idx\` ON \`footer_company_lines_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_company_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`kind\` text DEFAULT 'text',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_company_lines_order_idx\` ON \`footer_company_lines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_company_lines_parent_id_idx\` ON \`footer_company_lines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_badges\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_badges_order_idx\` ON \`footer_badges\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_badges_parent_id_idx\` ON \`footer_badges\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_badges_image_idx\` ON \`footer_badges\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_columns_blocks_lines_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_columns_blocks_lines\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_lines_items_order_idx\` ON \`footer_columns_blocks_lines_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_lines_items_parent_id_idx\` ON \`footer_columns_blocks_lines_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_columns_blocks_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`kind\` text DEFAULT 'text',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_columns_blocks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_lines_order_idx\` ON \`footer_columns_blocks_lines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_lines_parent_id_idx\` ON \`footer_columns_blocks_lines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_columns_blocks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer_columns\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_order_idx\` ON \`footer_columns_blocks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_blocks_parent_id_idx\` ON \`footer_columns_blocks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_columns\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_columns_order_idx\` ON \`footer_columns\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_columns_parent_id_idx\` ON \`footer_columns\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_quick_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_quick_links_order_idx\` ON \`footer_quick_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_quick_links_parent_id_idx\` ON \`footer_quick_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_policy_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_policy_links_order_idx\` ON \`footer_policy_links\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_policy_links_parent_id_idx\` ON \`footer_policy_links\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_social\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_social_order_idx\` ON \`footer_social\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_social_parent_id_idx\` ON \`footer_social\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_social_image_idx\` ON \`footer_social\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`footer_apps\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`footer\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_apps_order_idx\` ON \`footer_apps\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`footer_apps_parent_id_idx\` ON \`footer_apps\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_apps_image_idx\` ON \`footer_apps\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`footer\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`company_name\` text DEFAULT 'Công ty Cổ phần Phân Bón Miền Nam' NOT NULL,
  	\`company_logo_id\` integer,
  	\`quick_links_title\` text DEFAULT 'Liên kết nhanh',
  	\`copyright\` text DEFAULT '© 2025 Công ty Cổ phần Phân Bón Miền Nam. All Rights Reserved.',
  	\`newsletter_title\` text DEFAULT 'Đăng ký để nhận hướng dẫn, kỹ thuật, thông tin khuyến mãi, sản phẩm mới sớm nhất!',
  	\`newsletter_button\` text DEFAULT 'Gửi ngay',
  	\`moit_image_id\` integer,
  	\`moit_href\` text DEFAULT 'http://online.gov.vn',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`company_logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`moit_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`footer_company_logo_idx\` ON \`footer\` (\`company_logo_id\`);`)
  await db.run(sql`CREATE INDEX \`footer_moit_image_idx\` ON \`footer\` (\`moit_image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_banner\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`alt\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_banner_order_idx\` ON \`home_page_banner\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_banner_parent_id_idx\` ON \`home_page_banner\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_banner_image_idx\` ON \`home_page_banner\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_stats\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`icon_id\` integer NOT NULL,
  	\`number\` text NOT NULL,
  	\`plus\` integer DEFAULT true,
  	\`label\` text NOT NULL,
  	FOREIGN KEY (\`icon_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_stats_order_idx\` ON \`home_page_stats\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_stats_parent_id_idx\` ON \`home_page_stats\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_stats_icon_idx\` ON \`home_page_stats\` (\`icon_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`tag\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_services_order_idx\` ON \`home_page_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_services_parent_id_idx\` ON \`home_page_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_services_image_idx\` ON \`home_page_services\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_brands\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`href\` text NOT NULL,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_brands_order_idx\` ON \`home_page_brands\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_brands_parent_id_idx\` ON \`home_page_brands\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_brands_image_idx\` ON \`home_page_brands\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_news_columns\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_news_columns_order_idx\` ON \`home_page_news_columns\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_news_columns_parent_id_idx\` ON \`home_page_news_columns\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_shareholders_cards\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`color\` text DEFAULT 'green',
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_cards_order_idx\` ON \`home_page_shareholders_cards\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_cards_parent_id_idx\` ON \`home_page_shareholders_cards\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_cards_image_idx\` ON \`home_page_shareholders_cards\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_shareholders_docs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`year\` text,
  	\`title\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`date\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_docs_order_idx\` ON \`home_page_shareholders_docs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_docs_parent_id_idx\` ON \`home_page_shareholders_docs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_sustain_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`href\` text DEFAULT '/phat-trien-ben-vung',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_sustain_items_order_idx\` ON \`home_page_sustain_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_sustain_items_parent_id_idx\` ON \`home_page_sustain_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_why_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`desc\` text,
  	\`image_id\` integer NOT NULL,
  	\`href\` text DEFAULT '#',
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_why_items_order_idx\` ON \`home_page_why_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_items_parent_id_idx\` ON \`home_page_why_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_why_items_image_idx\` ON \`home_page_why_items\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_factories_phones\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`fax\` integer DEFAULT false,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page_factories\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_factories_phones_order_idx\` ON \`home_page_factories_phones\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_factories_phones_parent_id_idx\` ON \`home_page_factories_phones\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_factories\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`image_id\` integer NOT NULL,
  	\`map_href\` text,
  	\`address\` text,
  	FOREIGN KEY (\`image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_factories_order_idx\` ON \`home_page_factories\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_factories_parent_id_idx\` ON \`home_page_factories\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_factories_image_idx\` ON \`home_page_factories\` (\`image_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`about_eyebrow\` text DEFAULT 'Công ty Cổ phần Phân Bón Miền Nam',
  	\`about_title\` text DEFAULT 'TỰ HÀO THƯƠNG HIỆU QUỐC GIA VIỆT NAM NĂM 2026',
  	\`about_desc\` text,
  	\`about_button_label\` text DEFAULT 'Tìm hiểu thêm',
  	\`about_button_href\` text,
  	\`about_bg_id\` integer,
  	\`about_img_greenhouse_id\` integer,
  	\`about_img_spray_id\` integer,
  	\`about_img_main_id\` integer,
  	\`about_img_card_id\` integer,
  	\`about_img_soil_id\` integer,
  	\`about_years_number\` text DEFAULT '50',
  	\`about_years_label\` text DEFAULT 'Năm hình thành và phát triển (19/4/1976-nay)',
  	\`services_title\` text DEFAULT 'Sản phẩm - Dịch vụ chính',
  	\`brands_title\` text DEFAULT 'Nhãn hiệu của Phân Bón Miền Nam',
  	\`products_eyebrow\` text DEFAULT 'Sản phẩm dịch vụ',
  	\`products_title\` text DEFAULT 'Sản phẩm nổi bật',
  	\`field_title\` text DEFAULT 'Đồng hành cùng nhà Nông',
  	\`field_big_id\` integer,
  	\`shareholders_title\` text DEFAULT 'Quan hệ cổ đông',
  	\`shareholders_desc\` text,
  	\`shareholders_detail_label\` text DEFAULT 'Chi tiết',
  	\`shareholders_detail_href\` text DEFAULT '/co-dong',
  	\`shareholders_bg_id\` integer,
  	\`sustain_bg_id\` integer,
  	\`sustain_title\` text DEFAULT 'Phát triển bền vững',
  	\`sustain_desc\` text,
  	\`sustain_button_label\` text DEFAULT 'Tìm hiểu thêm',
  	\`sustain_button_href\` text DEFAULT '/phat-trien-ben-vung',
  	\`why_title\` text DEFAULT 'Vì sao chọn chúng tôi',
  	\`why_desc\` text,
  	\`why_button_label\` text DEFAULT 'Tìm hiểu thêm',
  	\`factories_title\` text DEFAULT 'Nhà máy',
  	\`map_label\` text DEFAULT 'Xem trên Googlemap',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`about_bg_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_img_greenhouse_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_img_spray_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_img_main_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_img_card_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`about_img_soil_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`field_big_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`shareholders_bg_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`sustain_bg_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_about_about_bg_idx\` ON \`home_page\` (\`about_bg_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_about_about_img_greenhouse_idx\` ON \`home_page\` (\`about_img_greenhouse_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_about_about_img_spray_idx\` ON \`home_page\` (\`about_img_spray_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_about_about_img_main_idx\` ON \`home_page\` (\`about_img_main_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_about_about_img_card_idx\` ON \`home_page\` (\`about_img_card_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_about_about_img_soil_idx\` ON \`home_page\` (\`about_img_soil_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_field_big_idx\` ON \`home_page\` (\`field_big_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_shareholders_shareholders_bg_idx\` ON \`home_page\` (\`shareholders_bg_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_sustain_sustain_bg_idx\` ON \`home_page\` (\`sustain_bg_id\`);`)
  await db.run(sql`CREATE TABLE \`home_page_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`products_id\` integer,
  	\`news_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`home_page\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`products_id\`) REFERENCES \`products\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_page_rels_order_idx\` ON \`home_page_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`home_page_rels_parent_idx\` ON \`home_page_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_rels_path_idx\` ON \`home_page_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`home_page_rels_products_id_idx\` ON \`home_page_rels\` (\`products_id\`);`)
  await db.run(sql`CREATE INDEX \`home_page_rels_news_id_idx\` ON \`home_page_rels\` (\`news_id\`);`)
  await db.run(sql`CREATE TABLE \`products_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`banner_id\` integer,
  	\`breadcrumb\` text DEFAULT 'Sản phẩm - Dịch vụ',
  	\`heading\` text DEFAULT 'Sản phẩm - Dịch vụ',
  	\`search_placeholder\` text DEFAULT 'Nhập từ khóa',
  	\`categories_title\` text DEFAULT 'Sản phẩm - Dịch vụ',
  	\`brands_title\` text DEFAULT 'Nhãn hiệu',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`banner_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`products_page_banner_idx\` ON \`products_page\` (\`banner_id\`);`)
  await db.run(sql`CREATE TABLE \`farmers_page_tabs\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`anchor\` text NOT NULL,
  	\`big_id\` integer,
  	FOREIGN KEY (\`big_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`farmers_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`farmers_page_tabs_order_idx\` ON \`farmers_page_tabs\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`farmers_page_tabs_parent_id_idx\` ON \`farmers_page_tabs\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`farmers_page_tabs_big_idx\` ON \`farmers_page_tabs\` (\`big_id\`);`)
  await db.run(sql`CREATE TABLE \`farmers_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`banner_id\` integer,
  	\`breadcrumb\` text DEFAULT 'Đồng hành cùng nông dân',
  	\`heading\` text DEFAULT 'Đồng hành cùng nhà Nông',
  	\`per_page\` numeric DEFAULT 15,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`banner_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`farmers_page_banner_idx\` ON \`farmers_page\` (\`banner_id\`);`)
  await db.run(sql`CREATE TABLE \`farmers_page_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`news_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`farmers_page\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`news_id\`) REFERENCES \`news\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`farmers_page_rels_order_idx\` ON \`farmers_page_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`farmers_page_rels_parent_idx\` ON \`farmers_page_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`farmers_page_rels_path_idx\` ON \`farmers_page_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`farmers_page_rels_news_id_idx\` ON \`farmers_page_rels\` (\`news_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_page_address_blocks_lines_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`contact_page_address_blocks_lines\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_lines_items_order_idx\` ON \`contact_page_address_blocks_lines_items\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_lines_items_parent_id_idx\` ON \`contact_page_address_blocks_lines_items\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_page_address_blocks_lines\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` text NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`kind\` text DEFAULT 'text',
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`contact_page_address_blocks\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_lines_order_idx\` ON \`contact_page_address_blocks_lines\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_lines_parent_id_idx\` ON \`contact_page_address_blocks_lines\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_page_address_blocks\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`map_href\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`contact_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_order_idx\` ON \`contact_page_address_blocks\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_address_blocks_parent_id_idx\` ON \`contact_page_address_blocks\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_page_socials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`text\` text NOT NULL,
  	\`href\` text NOT NULL,
  	\`logo_id\` integer,
  	\`qr_id\` integer,
  	FOREIGN KEY (\`logo_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`qr_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`contact_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_page_socials_order_idx\` ON \`contact_page_socials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_socials_parent_id_idx\` ON \`contact_page_socials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_socials_logo_idx\` ON \`contact_page_socials\` (\`logo_id\`);`)
  await db.run(sql`CREATE INDEX \`contact_page_socials_qr_idx\` ON \`contact_page_socials\` (\`qr_id\`);`)
  await db.run(sql`CREATE TABLE \`contact_page\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`breadcrumb\` text DEFAULT 'Liên hệ',
  	\`heading\` text DEFAULT 'Liên hệ',
  	\`form_heading\` text DEFAULT 'Gửi thông tin đến Công ty Cổ phần Phân Bón Miền Nam',
  	\`form_intro\` text DEFAULT 'Mọi sự hợp tác tốt đẹp đều bắt đầu từ một cuộc trò chuyện. Hãy liên hệ với chúng tôi, mọi mong muốn của bạn',
  	\`form_intro_highlight\` text DEFAULT 'sẽ được lắng nghe',
  	\`submit_label\` text DEFAULT 'Gửi ngay',
  	\`success_message\` text DEFAULT 'Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.',
  	\`social_title\` text DEFAULT 'Kết nối với chúng tôi',
  	\`hotline\` text DEFAULT '1900 5555 46',
  	\`decoration_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`decoration_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`contact_page_decoration_idx\` ON \`contact_page\` (\`decoration_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`products_rows\`;`)
  await db.run(sql`DROP TABLE \`products\`;`)
  await db.run(sql`DROP TABLE \`products_rels\`;`)
  await db.run(sql`DROP TABLE \`product_categories\`;`)
  await db.run(sql`DROP TABLE \`news\`;`)
  await db.run(sql`DROP TABLE \`contact_messages\`;`)
  await db.run(sql`DROP TABLE \`subscribers\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`site_settings_group_logos\`;`)
  await db.run(sql`DROP TABLE \`site_settings\`;`)
  await db.run(sql`DROP TABLE \`header_nav_items_children\`;`)
  await db.run(sql`DROP TABLE \`header_nav_items\`;`)
  await db.run(sql`DROP TABLE \`header\`;`)
  await db.run(sql`DROP TABLE \`footer_company_lines_items\`;`)
  await db.run(sql`DROP TABLE \`footer_company_lines\`;`)
  await db.run(sql`DROP TABLE \`footer_badges\`;`)
  await db.run(sql`DROP TABLE \`footer_columns_blocks_lines_items\`;`)
  await db.run(sql`DROP TABLE \`footer_columns_blocks_lines\`;`)
  await db.run(sql`DROP TABLE \`footer_columns_blocks\`;`)
  await db.run(sql`DROP TABLE \`footer_columns\`;`)
  await db.run(sql`DROP TABLE \`footer_quick_links\`;`)
  await db.run(sql`DROP TABLE \`footer_policy_links\`;`)
  await db.run(sql`DROP TABLE \`footer_social\`;`)
  await db.run(sql`DROP TABLE \`footer_apps\`;`)
  await db.run(sql`DROP TABLE \`footer\`;`)
  await db.run(sql`DROP TABLE \`home_page_banner\`;`)
  await db.run(sql`DROP TABLE \`home_page_stats\`;`)
  await db.run(sql`DROP TABLE \`home_page_services\`;`)
  await db.run(sql`DROP TABLE \`home_page_brands\`;`)
  await db.run(sql`DROP TABLE \`home_page_news_columns\`;`)
  await db.run(sql`DROP TABLE \`home_page_shareholders_cards\`;`)
  await db.run(sql`DROP TABLE \`home_page_shareholders_docs\`;`)
  await db.run(sql`DROP TABLE \`home_page_sustain_items\`;`)
  await db.run(sql`DROP TABLE \`home_page_why_items\`;`)
  await db.run(sql`DROP TABLE \`home_page_factories_phones\`;`)
  await db.run(sql`DROP TABLE \`home_page_factories\`;`)
  await db.run(sql`DROP TABLE \`home_page\`;`)
  await db.run(sql`DROP TABLE \`home_page_rels\`;`)
  await db.run(sql`DROP TABLE \`products_page\`;`)
  await db.run(sql`DROP TABLE \`farmers_page_tabs\`;`)
  await db.run(sql`DROP TABLE \`farmers_page\`;`)
  await db.run(sql`DROP TABLE \`farmers_page_rels\`;`)
  await db.run(sql`DROP TABLE \`contact_page_address_blocks_lines_items\`;`)
  await db.run(sql`DROP TABLE \`contact_page_address_blocks_lines\`;`)
  await db.run(sql`DROP TABLE \`contact_page_address_blocks\`;`)
  await db.run(sql`DROP TABLE \`contact_page_socials\`;`)
  await db.run(sql`DROP TABLE \`contact_page\`;`)
}
