export default function PRMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false">
    <path d="M17 63V17h22c12 0 19 6 19 16S51 49 39 49H17M30 33h17c10 0 16 5 16 14 0 8-5 13-13 14M45 48l19 15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter" />
    <path d="M9 9h62v62H9z" stroke="currentColor" strokeOpacity=".22" />
  </svg>;
}
