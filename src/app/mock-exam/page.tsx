import Link from "next/link";

export default function MockExamIndex() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">模試</h1>
      <Link href="/mock-exam/mini20" className="card p-5 block">
        <div className="font-bold">📝 20問ミニ模試</div>
        <div className="text-xs muted mt-1">10〜15分・弱点タグ表示</div>
      </Link>
      <Link href="/mock-exam/full50" className="card p-5 block">
        <div className="font-bold">📚 50問中間模試</div>
        <div className="text-xs muted mt-1">35〜50分・章を跨いだ確認</div>
      </Link>
    </div>
  );
}
