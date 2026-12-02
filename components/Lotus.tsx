export default function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden>
      <g fill="#f9c5cf" stroke="#e58fa0" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M60 4C44 26 44 54 60 72C76 54 76 26 60 4Z" fill="#fbd5dc" />
        <path d="M60 72C34 68 14 48 10 26C34 28 52 44 60 72Z" />
        <path d="M60 72C86 68 106 48 110 26C86 28 68 44 60 72Z" />
        <path d="M60 72C30 76 10 66 2 50C26 48 48 58 60 72Z" opacity=".75" />
        <path d="M60 72C90 76 110 66 118 50C94 48 72 58 60 72Z" opacity=".75" />
      </g>
    </svg>
  );
}
