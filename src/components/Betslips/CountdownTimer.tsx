import React, { useEffect, useState } from 'react';
interface CountdownTimerProps {
  hours: number;
  minutes: number;
  seconds: number;
  className?: string;
}
export function CountdownTimer({
  hours,
  minutes,
  seconds,
  className = ''
}: CountdownTimerProps) {
  const initialTotal = hours * 3600 + minutes * 60 + seconds;
  const [remaining, setRemaining] = useState(initialTotal);
  useEffect(() => {
    if (remaining <= 0) return;
    const interval = setInterval(() => {
      setRemaining((r) => r > 0 ? r - 1 : 0);
    }, 1000);
    return () => clearInterval(interval);
  }, [remaining]);
  const h = Math.floor(remaining / 3600);
  const m = Math.floor(remaining % 3600 / 60);
  const s = remaining % 60;
  if (remaining <= 0) {
    return <span className={`${className} text-red-400`}>Expired</span>;
  }
  return (
    <span className={className}>
      {h}h {String(m).padStart(2, '0')}m {String(s).padStart(2, '0')}s
    </span>);

}