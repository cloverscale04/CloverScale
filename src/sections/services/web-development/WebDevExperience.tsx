import { WebDevPlansSection } from "./WebDevPlansSection";
import { WebBuildWorkflowSection } from "./WebBuildWorkflowSection";
import { WebMaintenanceSection } from "./WebMaintenanceSection";
import { WebTechAndInfraSection } from "./WebTechAndInfraSection";
import { WebKnowledgeFaqSection } from "./WebKnowledgeFaqSection";

export function WebDevExperience() {
  return (
    <div className="relative z-10 pb-20">
      <WebDevPlansSection />
      <WebBuildWorkflowSection />
      <WebMaintenanceSection />
      <WebTechAndInfraSection />
      <WebKnowledgeFaqSection />
    </div>
  );
}
