type Props = {
  highlight?: string;
  view?: "front" | "back";
  className?: string;
};

// 簡易シルエット。学習補助用で解剖学的厳密性は持たない。
export function BodySilhouette({ highlight, view = "front", className }: Props) {
  const isHL = (key: string) => highlight === key;
  const hlColor = "#f472b6";
  const baseFill = "#1e293b";
  const baseStroke = "#64748b";
  return (
    <svg
      viewBox="0 0 220 360"
      className={className}
      role="img"
      aria-label="人体シルエット(学習補助)"
    >
      <defs>
        <linearGradient id="muscleHL" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={hlColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={hlColor} stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {/* head */}
      <ellipse cx="110" cy="30" rx="22" ry="26" fill={baseFill} stroke={baseStroke} />
      {/* neck */}
      <rect x="100" y="54" width="20" height="14" fill={baseFill} stroke={baseStroke} />
      {/* torso */}
      <path d="M70 68 L150 68 L160 170 L60 170 Z" fill={baseFill} stroke={baseStroke} />
      {/* arms */}
      <path d="M70 72 L40 90 L34 170 L52 174 L66 100 Z" fill={baseFill} stroke={baseStroke} />
      <path d="M150 72 L180 90 L186 170 L168 174 L154 100 Z" fill={baseFill} stroke={baseStroke} />
      {/* forearm */}
      <path d="M34 170 L26 240 L46 240 L52 174 Z" fill={baseFill} stroke={baseStroke} />
      <path d="M186 170 L194 240 L174 240 L168 174 Z" fill={baseFill} stroke={baseStroke} />
      {/* hips */}
      <path d="M60 170 L160 170 L150 200 L70 200 Z" fill={baseFill} stroke={baseStroke} />
      {/* thighs */}
      <path d="M70 200 L60 290 L100 290 L105 200 Z" fill={baseFill} stroke={baseStroke} />
      <path d="M150 200 L160 290 L120 290 L115 200 Z" fill={baseFill} stroke={baseStroke} />
      {/* calf */}
      <path d="M62 290 L58 350 L98 350 L100 290 Z" fill={baseFill} stroke={baseStroke} />
      <path d="M158 290 L162 350 L122 350 L120 290 Z" fill={baseFill} stroke={baseStroke} />

      {/* Highlights — front view */}
      {view === "front" && (
        <>
          {isHL("pectoralis-major") && (
            <path d="M78 78 L142 78 L142 120 Q110 130 78 120 Z" fill="url(#muscleHL)" />
          )}
          {isHL("deltoid") && (
            <>
              <path d="M62 70 L92 72 L78 100 L60 95 Z" fill="url(#muscleHL)" />
              <path d="M158 70 L128 72 L142 100 L160 95 Z" fill="url(#muscleHL)" />
            </>
          )}
          {isHL("abdominals") && (
            <path d="M88 122 L132 122 L130 170 L90 170 Z" fill="url(#muscleHL)" />
          )}
          {isHL("quadriceps") && (
            <>
              <path d="M72 205 L100 205 L96 285 L66 285 Z" fill="url(#muscleHL)" />
              <path d="M120 205 L148 205 L154 285 L124 285 Z" fill="url(#muscleHL)" />
            </>
          )}
        </>
      )}

      {/* Highlights — back-ish (近似) */}
      {view === "back" && (
        <>
          {isHL("latissimus-dorsi") && (
            <path d="M72 90 L148 90 L144 160 L76 160 Z" fill="url(#muscleHL)" />
          )}
          {isHL("gluteus-maximus") && (
            <path d="M72 178 L148 178 L144 215 L76 215 Z" fill="url(#muscleHL)" />
          )}
          {isHL("gluteus-medius") && (
            <>
              <path d="M68 176 L88 176 L86 205 L70 205 Z" fill="url(#muscleHL)" />
              <path d="M152 176 L132 176 L134 205 L150 205 Z" fill="url(#muscleHL)" />
            </>
          )}
          {isHL("hamstrings") && (
            <>
              <path d="M70 210 L102 210 L98 290 L66 290 Z" fill="url(#muscleHL)" />
              <path d="M118 210 L150 210 L154 290 L122 290 Z" fill="url(#muscleHL)" />
            </>
          )}
        </>
      )}
      {/* note */}
      <text x="110" y="358" textAnchor="middle" fontSize="9" fill="#64748b">
        学習補助イラスト
      </text>
    </svg>
  );
}

export const MUSCLE_VISUAL_VIEW: Record<string, "front" | "back"> = {
  "pectoralis-major": "front",
  "deltoid": "front",
  "abdominals": "front",
  "quadriceps": "front",
  "latissimus-dorsi": "back",
  "gluteus-maximus": "back",
  "gluteus-medius": "back",
  "hamstrings": "back",
};
