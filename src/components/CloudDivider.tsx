/** 祥云回纹分隔带 */
export default function CloudDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`relative z-10 flex justify-center overflow-hidden py-2 ${flip ? "rotate-180" : ""}`} aria-hidden>
      <svg width="720" height="40" viewBox="0 0 720 40" fill="none" className="opacity-60">
        <g stroke="#d4a24e" strokeWidth="1.1" strokeLinecap="round">
          <path d="M0 20 H300" opacity="0.5" />
          <path d="M420 20 H720" opacity="0.5" />
          {/* 中央祥云 */}
          <path d="M360 8 c-8 0 -12 5 -12 10 c0 6 5 9 10 9 c-1 4 -5 6 -9 6 h22 c-5 0 -8 -2 -9 -6 c6 0 10 -4 10 -9 c0 -6 -5 -10 -12 -10 z" />
          <path d="M330 20 c0 -5 4 -8 8 -8 c5 0 8 3 8 8" opacity="0.8" />
          <path d="M374 28 c0 -5 4 -8 8 -8 c5 0 8 3 8 8" opacity="0.8" />
          {/* 两侧回纹 */}
          <path d="M308 14 v12 h10 v-8 h-6" opacity="0.7" />
          <path d="M412 26 v-12 h-10 v8 h6" opacity="0.7" />
        </g>
        <circle cx="360" cy="20" r="1.6" fill="#f0c878" />
      </svg>
    </div>
  );
}
