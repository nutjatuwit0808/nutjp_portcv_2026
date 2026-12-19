/** หน้าหุ่นยนต์ตัวเล็ก (SVG) ใช้ใน ScrollBuddy และปุ่มต่าง ๆ */
export function BotFace({
  mood = "idle",
  size = 40,
}: {
  mood?: "idle" | "happy" | "wow";
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <line x1="24" y1="4" x2="24" y2="10" stroke="#cfc6f5" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="4" r="3" fill="#ffe08a" />
      <rect x="5" y="10" width="38" height="32" rx="12" fill="#ffffff" stroke="#e3dcf7" strokeWidth="1.5" />
      <rect x="10" y="15" width="28" height="20" rx="7" fill="#272250" />
      {mood === "happy" ? (
        <>
          <path d="M15 25 q3 -4 6 0" stroke="#8fe3c4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M27 25 q3 -4 6 0" stroke="#8fe3c4" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : mood === "wow" ? (
        <>
          <circle cx="18" cy="23" r="2.6" fill="#8fe3c4" />
          <circle cx="30" cy="23" r="2.6" fill="#8fe3c4" />
        </>
      ) : (
        <>
          <rect x="16.5" y="20" width="3" height="6" rx="1.5" fill="#8fe3c4" />
          <rect x="28.5" y="20" width="3" height="6" rx="1.5" fill="#8fe3c4" />
        </>
      )}
      {mood === "wow" ? (
        <circle cx="24" cy="30" r="1.8" fill="#8fe3c4" />
      ) : (
        <path d="M20.5 29 q3.5 3 7 0" stroke="#8fe3c4" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      <circle cx="12.5" cy="30" r="2" fill="#ffb3d1" opacity="0.9" />
      <circle cx="35.5" cy="30" r="2" fill="#ffb3d1" opacity="0.9" />
    </svg>
  );
}
