import { coachingRepo } from "@/data";
import { DesignShowcase } from "./design-showcase";

export default async function DesignPage() {
  const dashboard = await coachingRepo.getClientDashboard();
  return <DesignShowcase data={dashboard} />;
}
