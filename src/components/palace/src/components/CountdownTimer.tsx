import { useState, useEffect } from 'react'

export default function CountdownTimer({ targetDate }: { targetDate: Date }) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now()
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  const pad = (n: number) => String(n).padStart(2, '0')
  return (
    <p style={{
      color: 'rgb(231,147,0)',
      fontFamily: '"Cormorant Upright", serif',
      fontWeight: 500,
      fontSize: '34px',
      lineHeight: '1em',
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
      margin: 0,
    }}>
      {pad(t.days)}D {pad(t.hours)}H {pad(t.minutes)}M
    </p>
  )
}
