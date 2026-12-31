import { AppDevPlansSection } from "./AppDevPlansSection";
import { BuildLaunchLifecycleSection } from "./BuildLaunchLifecycleSection";
import { AppManagementSection } from "./AppManagementSection";
import { ClientJourneyDocsSection } from "./ClientJourneyDocsSection";
import { TechnicalKnowledgeBaseSection } from "./TechnicalKnowledgeBaseSection";

export function AppDevExperience() {
  return (
    <div className="relative z-10 pb-20">
      <AppDevPlansSection />
      <BuildLaunchLifecycleSection />
      <AppManagementSection />
      <ClientJourneyDocsSection />
      <TechnicalKnowledgeBaseSection />
    </div>
  );
}
