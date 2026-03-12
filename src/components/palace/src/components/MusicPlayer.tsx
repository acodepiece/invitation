import { useState, useRef, type CSSProperties } from 'react'

const MUSIC_SRC = 'https://framerusercontent.com/assets/q8x7MYVF61gOLfkcxdG7dlXjxw.mp3'

function PlayIcon() {
  return (
    <svg aria-label="play audio" style={{ marginRight: '0', flexShrink: 0, cursor: 'pointer' }}
      viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
      <path d="M 5.379 1.292 C 4.968 1.033 4.449 1.017 4.023 1.251 C 3.598 1.486 3.334 1.933 3.333 2.419 L 3.333 13.581 C 3.334 14.067 3.598 14.514 4.023 14.749 C 4.449 14.983 4.968 14.967 5.379 14.708 L 14.215 9.127 C 14.602 8.883 14.836 8.457 14.836 8 C 14.836 7.543 14.602 7.117 14.215 6.873 Z" fill="#333" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg aria-label="pause audio" style={{ marginRight: '0', flexShrink: 0, cursor: 'pointer' }}
      viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="2" width="3.5" height="12" rx="1" fill="#333" />
      <rect x="9.5" y="2" width="3.5" height="12" rx="1" fill="#333" />
    </svg>
  )
}

function AudioButton({ padding, borderRadius }: { padding: string; borderRadius: string }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setPlaying(!playing)
  }

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      overflow: 'hidden', background: 'rgb(248, 104, 0)',
      padding, borderRadius,
    }}>
      <audio ref={audioRef} loop preload="metadata" src={MUSIC_SRC} />
      <div onClick={toggle}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </div>
    </div>
  )
}

export default function MusicPlayer() {
  return (
    <div className="framer-pqdohn" data-framer-name="Music">
      <div className="ssr-variant hidden-111y3eh">
        <div className="framer-mt57a8-container" data-framer-name="Add your music file"
          style={{ willChange: 'transform', opacity: '1', transform: 'none' } as CSSProperties}>
          <AudioButton padding="14px" borderRadius="8px" />
        </div>
      </div>
      <div className="ssr-variant hidden-4tov0q hidden-faqwma">
        <div className="framer-mt57a8-container" data-framer-name="Add your music file"
          style={{ willChange: 'transform', opacity: '1', transform: 'none' } as CSSProperties}>
          <AudioButton padding="10px" borderRadius="20px" />
        </div>
      </div>
    </div>
  )
}
