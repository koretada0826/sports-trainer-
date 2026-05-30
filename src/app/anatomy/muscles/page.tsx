import Link from "next/link";
import { muscles } from "@/data/muscles";

export default function MusclesIndex() {
  const regions = [
    { key: "upper", label: "上半身" },
    { key: "core", label: "体幹" },
    { key: "lower", label: "下半身" },
  ] as const;
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">筋肉図鑑</h1>
      <p className="muted text-xs">対象筋をタップで詳細</p>
      {regions.map((r) => (
        <section key={r.key} className="card p-4">
          <h2 className="font-bold mb-2">{r.label}</h2>
          <ul className="grid grid-cols-2 gap-2">
            {muscles
              .filter((m) => m.region === r.key)
              .map((m) => (
                <li key={m.id}>
                  <Link
                    href={`/anatomy/muscles/${m.id}`}
                    className="card p-3 block hover:bg-[#152042]"
                  >
                    <div className="font-semibold text-sm">{m.name}</div>
                    <div className="text-xs muted">{m.reading}</div>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
