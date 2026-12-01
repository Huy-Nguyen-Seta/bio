import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import Shell from "@/components/Shell";
import { getContactPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContactPage();
  return { title: `${c.heading} | Phân Bón Miền Nam` };
}

export default async function Page() {
  const c = await getContactPage();
  return (
    <Shell>
      <ContactPage c={c} />
    </Shell>
  );
}
