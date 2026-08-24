import { WandSparkles } from "lucide-react";
import { ResourceFoundation } from "@/components/feedback/resource-foundation";
export default function JobsPage() { return <ResourceFoundation title="Jobs" singular="job" description="Follow queued, running, completed, and failed reconstruction work." icon={WandSparkles} canCreate={false} />; }
