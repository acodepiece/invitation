import { useState, useEffect } from 'react';
import { useSouthIndianData } from './hooks/useSouthIndianData';

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function Footer() {
  const { groomName, brideName, hashtag, instagramUrl, copyrightText, countdownTarget } =
    useSouthIndianData();
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(countdownTarget));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(countdownTarget)), 1000);
    return () => clearInterval(timer);
  }, [countdownTarget]);

  return (
    <footer className="py-20 px-6 text-center" style={{ background: 'var(--si-bg)' }}>
      {/* Countdown */}
      <div className="flex justify-center gap-8 mb-12">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Mins', value: timeLeft.minutes },
          { label: 'Secs', value: timeLeft.seconds },
        ].map(({ label, value }) => (
          <div key={label} className="text-center">
            <div
              style={{
                fontFamily: "'Cormorant Upright', serif",
                color: 'var(--si-cream)',
                fontSize: '2.5rem',
                lineHeight: 1,
              }}
            >
              {String(value).padStart(2, '0')}
            </div>
            <div
              className="text-xs mt-1 uppercase tracking-widest"
              style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Names */}
      <p
        style={{
          fontFamily: "'Cormorant Upright', serif",
          color: 'var(--si-cream)',
          fontSize: '1.5rem',
        }}
        className="mb-4"
      >
        {groomName} &amp; {brideName}
      </p>

      {/* Hashtag link */}
      {hashtag && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm hover:opacity-70 transition-opacity"
          style={{ color: 'var(--si-secondary)', fontFamily: "'Gotu', sans-serif" }}
        >
          {hashtag}
        </a>
      )}

      <p
        className="mt-8 text-xs"
        style={{
          color: 'var(--si-cream)',
          opacity: 0.3,
          fontFamily: "'Gotu', sans-serif",
        }}
      >
        {copyrightText}
      </p>
    </footer>
  );
}
