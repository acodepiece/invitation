import { motion } from 'framer-motion';
import { useSouthIndianData } from './hooks/useSouthIndianData';

// Tamil Nadu bride & groom wedding illustration — gold stroke SVG
function TamilWeddingCouple() {
  return (
    <svg
      viewBox="0 0 200 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-48 h-48"
      aria-label="Tamil wedding couple"
    >
      {/* ── TORANAM ARCH (mango leaf garland) ── */}
      <path d="M8 52 Q100 8 192 52" stroke="var(--si-secondary)" strokeWidth="1.25" fill="none" />
      {/* Hanging mango leaves */}
      {[16, 30, 44, 58, 72, 88, 100, 112, 128, 142, 156, 170, 184].map((x, i) => {
        const yBase = 52 + (i % 2) * 6;
        const rotate = i % 2 === 0 ? 15 : -15;
        return (
          <ellipse
            key={x}
            cx={x}
            cy={yBase + 7}
            rx="4.5"
            ry="8"
            transform={`rotate(${rotate}, ${x}, ${yBase + 7})`}
            fill="rgba(45,106,79,0.28)"
            stroke="var(--si-leaf-green)"
            strokeWidth="0.75"
          />
        );
      })}
      {/* Small yellow dots at arch junction (marigold flowers) */}
      {[30, 60, 100, 140, 170].map((x) => (
        <circle key={x} cx={x} cy={48} r="3" fill="rgba(212,175,55,0.5)" stroke="var(--si-secondary)" strokeWidth="0.5" />
      ))}

      {/* ── GROOM (left, x-center 58) ── */}
      {/* Head */}
      <circle cx="58" cy="82" r="18" fill="rgba(212,175,55,0.07)" stroke="var(--si-secondary)" strokeWidth="1.25" />
      {/* Eyes */}
      <ellipse cx="52.5" cy="80" rx="2.8" ry="2.2" fill="var(--si-secondary)" opacity="0.85" />
      <ellipse cx="63.5" cy="80" rx="2.8" ry="2.2" fill="var(--si-secondary)" opacity="0.85" />
      {/* Tilak */}
      <ellipse cx="58" cy="72" rx="1.5" ry="2.5" fill="var(--si-accent)" opacity="0.9" />
      {/* Smile */}
      <path d="M53 87 Q58 92 63 87" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />
      {/* Mustache */}
      <path d="M53 84 Q58 82 63 84" stroke="var(--si-secondary)" strokeWidth="1" fill="none" opacity="0.5" />

      {/* Neck */}
      <path d="M54 100 L54 107 M62 100 L62 107" stroke="var(--si-secondary)" strokeWidth="1" opacity="0.6" />

      {/* Kurta / shirt */}
      <path
        d="M36 108 Q44 103 54 101 L62 101 Q72 103 80 108 L78 148 Q58 153 38 148 Z"
        fill="rgba(212,175,55,0.07)"
        stroke="var(--si-secondary)"
        strokeWidth="1.1"
      />
      {/* Kurta collar V */}
      <path d="M54 101 Q58 110 62 101" stroke="var(--si-secondary)" strokeWidth="0.75" fill="none" opacity="0.7" />
      {/* Angavastram drape (shoulder sash) */}
      <path
        d="M36 112 Q46 104 55 109 Q58 107 61 109 Q72 104 80 108"
        stroke="var(--si-accent)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.85"
      />
      <path d="M36 112 Q31 130 33 155" stroke="var(--si-accent)" strokeWidth="1" fill="none" opacity="0.6" />
      {/* Left arm */}
      <path d="M36 112 Q29 128 30 148 Q34 152 38 150" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />
      {/* Right arm — extends toward center */}
      <path d="M80 112 Q87 128 85 146 Q82 150 80 148" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />

      {/* Veshti (dhoti) */}
      <path
        d="M38 148 Q58 153 78 148 L76 193 Q58 197 40 193 Z"
        fill="rgba(212,175,55,0.07)"
        stroke="var(--si-secondary)"
        strokeWidth="1.1"
      />
      {/* Veshti gold border strip */}
      <path d="M39 183 Q58 187 77 183" stroke="var(--si-accent)" strokeWidth="1.25" fill="none" opacity="0.65" />
      {/* Center pleat */}
      <path d="M58 148 Q57 170 58 193" stroke="var(--si-secondary)" strokeWidth="0.75" opacity="0.4" />

      {/* ── BRIDE (right, x-center 142) ── */}
      {/* Kondai (hair bun) */}
      <ellipse cx="142" cy="64" rx="13" ry="10" fill="rgba(212,175,55,0.12)" stroke="var(--si-secondary)" strokeWidth="1" />
      {/* Flowers in kondai */}
      {[131, 142, 153].map((fx, i) => (
        <g key={fx}>
          <circle cx={fx} cy={i === 1 ? 56 : 63} r="4" fill="rgba(212,175,55,0.25)" stroke="var(--si-accent)" strokeWidth="0.75" />
          <circle cx={fx} cy={i === 1 ? 56 : 63} r="1.2" fill="var(--si-accent)" opacity="0.9" />
        </g>
      ))}

      {/* Head */}
      <circle cx="142" cy="84" r="18" fill="rgba(212,175,55,0.07)" stroke="var(--si-secondary)" strokeWidth="1.25" />
      {/* Bindi */}
      <circle cx="142" cy="75" r="2.8" fill="var(--si-accent)" opacity="0.95" />
      <circle cx="142" cy="75" r="1" fill="rgba(255,255,255,0.5)" />
      {/* Eyes with kajal */}
      <ellipse cx="136.5" cy="82" rx="3" ry="2.2" fill="var(--si-secondary)" opacity="0.85" />
      <ellipse cx="147.5" cy="82" rx="3" ry="2.2" fill="var(--si-secondary)" opacity="0.85" />
      {/* Lash lines */}
      <path d="M133.5 80 L131 78" stroke="var(--si-secondary)" strokeWidth="0.75" opacity="0.6" />
      <path d="M150.5 80 L153 78" stroke="var(--si-secondary)" strokeWidth="0.75" opacity="0.6" />
      {/* Smile */}
      <path d="M137 89 Q142 94 147 89" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />

      {/* Jhumka earrings */}
      {[124, 160].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy="84" r="4" stroke="var(--si-secondary)" strokeWidth="1" fill="rgba(212,175,55,0.15)" />
          <circle cx={ex} cy="88" r="2" fill="var(--si-secondary)" opacity="0.6" />
          <path
            d={`M${ex - 2} 90 L${ex} 95 L${ex + 2} 90`}
            stroke="var(--si-secondary)"
            strokeWidth="0.75"
            fill="none"
            opacity="0.6"
          />
        </g>
      ))}

      {/* Neck */}
      <path d="M138 102 L138 109 M146 102 L146 109" stroke="var(--si-secondary)" strokeWidth="1" opacity="0.6" />

      {/* Necklace */}
      <path d="M128 110 Q142 118 156 110" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />
      <circle cx="142" cy="115" r="3" fill="var(--si-accent)" opacity="0.85" />
      <circle cx="134" cy="112" r="1.8" fill="var(--si-secondary)" opacity="0.5" />
      <circle cx="150" cy="112" r="1.8" fill="var(--si-secondary)" opacity="0.5" />

      {/* Saree blouse */}
      <path
        d="M122 110 L124 146 Q142 151 160 146 L162 110 Q154 105 142 103 Q130 105 122 110 Z"
        fill="rgba(212,175,55,0.07)"
        stroke="var(--si-secondary)"
        strokeWidth="1.1"
      />
      {/* Blouse neckline */}
      <path d="M138 103 Q142 112 146 103" stroke="var(--si-secondary)" strokeWidth="0.75" fill="none" opacity="0.7" />

      {/* Saree pallu drape over shoulder */}
      <path
        d="M122 114 Q112 135 114 165 Q117 178 122 190"
        stroke="var(--si-accent)"
        strokeWidth="1.75"
        fill="none"
        opacity="0.8"
      />
      {/* Pallu decorative edge */}
      <path
        d="M110 130 Q108 148 110 168"
        stroke="var(--si-secondary)"
        strokeWidth="0.75"
        fill="none"
        opacity="0.45"
        strokeDasharray="3 2"
      />

      {/* Arms */}
      <path d="M122 114 Q113 130 115 148" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />
      <path d="M162 114 Q171 130 169 148" stroke="var(--si-secondary)" strokeWidth="1" fill="none" />
      {/* Bangles */}
      {[143, 148].map((by) => (
        <ellipse key={by} cx="115" cy={by} rx="5.5" ry="2" stroke="var(--si-secondary)" strokeWidth="0.75" fill="none" opacity="0.65" />
      ))}
      <ellipse cx="115" cy="151" rx="5.5" ry="2" stroke="var(--si-accent)" strokeWidth="0.75" fill="none" opacity="0.65" />

      {/* Saree skirt */}
      <path
        d="M124 146 Q142 151 160 146 L162 197 Q142 201 122 197 Z"
        fill="rgba(212,175,55,0.07)"
        stroke="var(--si-secondary)"
        strokeWidth="1.1"
      />
      {/* Saree border */}
      <path d="M123 187 Q142 191 161 187" stroke="var(--si-accent)" strokeWidth="1.25" fill="none" opacity="0.65" />

      {/* ── GARLAND EXCHANGE (malai) center ── */}
      {/* Arc */}
      <path d="M84 125 Q100 138 116 125" stroke="var(--si-secondary)" strokeWidth="1" fill="none" strokeDasharray="3 2" />
      {/* Flowers on garland */}
      {[
        { cx: 85, cy: 125 },
        { cx: 92, cy: 132 },
        { cx: 100, cy: 135 },
        { cx: 108, cy: 132 },
        { cx: 115, cy: 125 },
      ].map(({ cx, cy }, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="3.5" fill="rgba(212,175,55,0.3)" stroke="var(--si-secondary)" strokeWidth="0.75" />
          <circle cx={cx} cy={cy} r="1" fill="var(--si-accent)" />
        </g>
      ))}

      {/* ── KUTHU VILAKKU (traditional lamp) ── */}
      {/* Flame */}
      <path d="M97 163 Q100 152 103 163 Q103 168 100 170 Q97 168 97 163 Z" fill="rgba(212,175,55,0.55)" stroke="var(--si-accent)" strokeWidth="0.75" />
      <path d="M99 163 Q100 156 101 163" fill="rgba(255,230,100,0.6)" stroke="none" />
      {/* Lamp cup */}
      <path d="M94 170 Q100 167 106 170 L108 176 Q100 179 92 176 Z" fill="rgba(212,175,55,0.2)" stroke="var(--si-secondary)" strokeWidth="1" />
      {/* Lamp stem */}
      <rect x="97" y="176" width="6" height="12" rx="2" fill="rgba(212,175,55,0.12)" stroke="var(--si-secondary)" strokeWidth="0.75" />
      {/* Lamp base disc */}
      <ellipse cx="100" cy="188" rx="12" ry="4" fill="rgba(212,175,55,0.18)" stroke="var(--si-secondary)" strokeWidth="1" />
      <ellipse cx="100" cy="188" rx="8" ry="2.5" stroke="var(--si-secondary)" strokeWidth="0.5" opacity="0.5" />

      {/* ── BOTTOM LOTUS DECORATION ── */}
      {/* Lotus petals */}
      {[-30, -15, 0, 15, 30].map((rot, i) => (
        <ellipse
          key={i}
          cx={100 + Math.sin((rot * Math.PI) / 180) * 14}
          cy={215 + Math.cos((rot * Math.PI) / 180) * 6 - 6}
          rx="5"
          ry="9"
          transform={`rotate(${rot}, ${100 + Math.sin((rot * Math.PI) / 180) * 14}, ${215 + Math.cos((rot * Math.PI) / 180) * 6 - 6})`}
          fill="rgba(212,175,55,0.18)"
          stroke="var(--si-secondary)"
          strokeWidth="0.75"
        />
      ))}
      <circle cx="100" cy="213" r="4" fill="rgba(212,175,55,0.35)" stroke="var(--si-secondary)" strokeWidth="0.75" />
      <circle cx="100" cy="213" r="1.5" fill="var(--si-accent)" />
    </svg>
  );
}

export default function Blessings() {
  const { groomParents, brideParents, shloka } = useSouthIndianData();

  return (
    <section className="py-24 px-6" style={{ background: 'var(--si-bg-alt)' }}>
      <div className="max-w-3xl mx-auto text-center">
        {/* Tamil wedding couple illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-8"
        >
          <TamilWeddingCouple />
        </motion.div>

        {/* Shloka */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          style={{
            fontFamily: "'Noto Serif Tamil', serif",
            color: 'var(--si-accent)',
            fontSize: '1.25rem',
            lineHeight: 2,
          }}
          className="mb-10"
        >
          {shloka}
        </motion.p>

        {/* Gold divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px" style={{ background: 'var(--si-secondary)' }} />
          <LotusIcon />
          <div className="flex-1 h-px" style={{ background: 'var(--si-secondary)' }} />
        </div>

        {/* Family names */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {groomParents && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-2"
                style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
              >
                Groom's Family
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Upright', serif",
                  color: 'var(--si-cream)',
                  fontSize: '1.1rem',
                }}
              >
                {groomParents}
              </p>
            </motion.div>
          )}
          {brideParents && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p
                className="text-xs uppercase tracking-widest mb-2"
                style={{ color: 'var(--si-accent)', fontFamily: "'Gotu', sans-serif" }}
              >
                Bride's Family
              </p>
              <p
                style={{
                  fontFamily: "'Cormorant Upright', serif",
                  color: 'var(--si-cream)',
                  fontSize: '1.1rem',
                }}
              >
                {brideParents}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}

function LotusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 18 C10 18 4 14 4 10 C4 6 10 2 10 2 C10 2 16 6 16 10 C16 14 10 18 10 18Z"
        stroke="var(--si-secondary)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}
