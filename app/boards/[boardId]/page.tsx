import BoardDetailClient from "./BoardDetailClient";

export function generateStaticParams() {
  return [{ boardId: "1" }, { boardId: "2" }, { boardId: "3" }];
}

export default function BoardDetailPage() {
  return <BoardDetailClient />;
}
