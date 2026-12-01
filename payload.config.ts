import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { EXPERIMENTAL_TableFeature, lexicalEditor } from "@payloadcms/richtext-lexical";
import { en } from "@payloadcms/translations/languages/en";
import { vi } from "@payloadcms/translations/languages/vi";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { ContactMessages } from "./src/cms/collections/ContactMessages";
import { Media } from "./src/cms/collections/Media";
import { News } from "./src/cms/collections/News";
import { ProductCategories } from "./src/cms/collections/ProductCategories";
import { Products } from "./src/cms/collections/Products";
import { Subscribers } from "./src/cms/collections/Subscribers";
import { Users } from "./src/cms/collections/Users";
import { ContactPage } from "./src/cms/globals/ContactPage";
import { FarmersPage } from "./src/cms/globals/FarmersPage";
import { Footer } from "./src/cms/globals/Footer";
import { Header } from "./src/cms/globals/Header";
import { HomePage } from "./src/cms/globals/HomePage";
import { ProductsPage } from "./src/cms/globals/ProductsPage";
import { SiteSettings } from "./src/cms/globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " — Phân Bón Miền Nam CMS" },
  },
  collections: [Users, Media, Products, ProductCategories, News, ContactMessages, Subscribers],
  globals: [SiteSettings, Header, Footer, HomePage, ProductsPage, FarmersPage, ContactPage],
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()] }),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "src/cms/payload-types.ts") },
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URI || "file:./payload.db" },
  }),
  sharp,
  i18n: {
    supportedLanguages: { vi, en },
    fallbackLanguage: "vi",
  },
  graphQL: { disable: true },
});
