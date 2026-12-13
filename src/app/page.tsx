import { connection } from "next/server";
import { getPortfolioData } from "@/lib/portfolio-store";
import { PortfolioClient } from "@/components/PortfolioClient";

export default async function HomePage() {
  await connection();
  const data = await getPortfolioData();
  return <PortfolioClient data={data} />;
}
