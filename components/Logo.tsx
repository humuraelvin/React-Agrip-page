export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-9 w-9" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#173324" />
        <path d="M32 54V30" stroke="#b9d96a" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 36c0-12 8-20 20-20 0 12-8 20-20 20z" fill="#b9d96a" />
        <path d="M32 44c0-10-7-17-17-17 0 10 7 17 17 17z" fill="#4f7a3a" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-tight text-forest">Zou</span>
    </span>
  );
}
