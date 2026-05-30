import { joints } from "@/data/joints";

export default function JointsIndex() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">関節図鑑</h1>
      {joints.map((j) => (
        <section key={j.id} className="card p-4">
          <h2 className="font-bold">{j.name}</h2>
          <p className="muted text-xs">{j.reading}</p>
          <div className="mt-2 text-sm">
            <div><span className="muted">主な動き:</span> {j.primaryActions.join(" / ")}</div>
            <div className="mt-1"><span className="muted">関連筋:</span> {j.relatedMuscles.join("、")}</div>
            <div className="mt-1"><span className="muted">関連種目:</span> {j.relatedExercises.join("、")}</div>
            <div className="mt-1"><span className="muted">よくあるエラー:</span> {j.commonErrors.join("、")}</div>
            <div className="mt-1"><span className="muted">評価方法:</span> {j.assessmentMethod}</div>
          </div>
        </section>
      ))}
    </div>
  );
}
