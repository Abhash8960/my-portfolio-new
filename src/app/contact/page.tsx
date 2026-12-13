import { connection } from "next/server";
import { getPortfolioData } from "@/lib/portfolio-store";
import { SiteShell } from "@/components/SiteShell";
import { ContactFormClient } from "@/components/ContactFormClient";

export default async function ContactPage() {
  await connection();
  const data = await getPortfolioData();

  return (
    <SiteShell data={data} active="contact">
      <ContactFormClient data={data} />
    </SiteShell>
  );
}
