type StampProps = {
  text?: string;
  className?: string;
  rotate?: number;
};

export function Stamp({ text = 'CLASSIFIED', className = '', rotate = -12 }: StampProps) {
  return (
    <span
      className={`case-stamp inline-block animate-stamp text-sm ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {text}
    </span>
  );
}

export function StatusStamp({ status }: { status: 'Open' | 'Cold' | 'Closed' }) {
  const color =
    status === 'Open'
      ? 'text-brass-400 border-brass-400/60'
      : status === 'Cold'
        ? 'text-evidence-500 border-evidence-500/60'
        : 'text-noir-200 border-noir-200/40';
  return (
    <span
      className={`case-stamp inline-block text-[10px] px-1.5 py-0.5 ${color}`}
      style={{ transform: 'rotate(-8deg)' }}
    >
      {status === 'Open' ? 'CASE OPEN' : status === 'Cold' ? 'COLD CASE' : 'CASE CLOSED'}
    </span>
  );
}
