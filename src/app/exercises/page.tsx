import Link from "next/link";
import { exercises } from "@/data/exercises";

export default function ExercisesIndex() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">種目図鑑</h1>
      <ul className="space-y-2">
        {exercises.map((e) => (
          <li key={e.id}>
            <Link href={`/exercises/${e.id}`} className="card p-4 block hover:bg-[#152042]">
              <div className="font-bold">{e.name}</div>
              <div className="text-xs muted mt-1">
                主働: {e.primaryMuscles.join("、")}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
