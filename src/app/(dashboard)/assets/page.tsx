import { Boxes } from "lucide-react";
import { ResourceFoundation } from "@/components/feedback/resource-foundation";
export default function AssetsPage() { return <ResourceFoundation title="Assets" singular="asset" description="Browse completed 3D outputs, previews, and authorized downloads." icon={Boxes} canCreate={false} />; }
