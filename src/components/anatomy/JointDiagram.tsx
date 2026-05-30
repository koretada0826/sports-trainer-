type Props = { className?: string };

// 関節動作の方向を矢印で示す概念図(矢状面)。
export function JointActionDiagram({ className }: Props) {
  return (
    <svg viewBox="0 0 360 220" className={className} role="img" aria-label="関節動作の方向(矢状面)">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#a78bfa" />
        </marker>
      </defs>
      <line x1="20" y1="200" x2="340" y2="200" stroke="#475569" />
      <text x="180" y="216" fontSize="11" fill="#94a3b8" textAnchor="middle">矢状面(横から見た面)</text>
      {/* 屈曲 */}
      <g>
        <circle cx="80" cy="120" r="6" fill="#a78bfa" />
        <path d="M80 120 Q60 80 100 50" stroke="#a78bfa" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
        <text x="80" y="160" fontSize="12" fill="#f1f5f9" textAnchor="middle">屈曲</text>
      </g>
      {/* 伸展 */}
      <g>
        <circle cx="200" cy="120" r="6" fill="#34d399" />
        <path d="M200 120 Q230 80 260 50" stroke="#34d399" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
        <text x="220" y="160" fontSize="12" fill="#f1f5f9" textAnchor="middle">伸展(反対方向)</text>
      </g>
      {/* 補足 */}
      <text x="20" y="20" fontSize="11" fill="#94a3b8">屈曲・伸展は矢状面の動き</text>
    </svg>
  );
}
