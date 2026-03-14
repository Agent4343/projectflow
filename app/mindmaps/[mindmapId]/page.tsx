import MindMapDetailClient from "./MindMapDetailClient";

export function generateStaticParams() {
  return [{ mindmapId: "1" }, { mindmapId: "2" }];
}

export default function MindMapDetailPage() {
  return <MindMapDetailClient />;
}
