import type { CSSProperties } from "react";
import type { PalaceEventConfig } from "../../../../weddingConfig";

interface Props {
  events: PalaceEventConfig[];
}

const elegantTitle: CSSProperties = {
  fontFamily: '"Cormorant Upright", serif',
  fontSize: "26px",
  fontWeight: "600",
  lineHeight: "1.2",
  color: "rgb(90, 55, 20)",
  margin: 0,
  textShadow: "0 1px 0px rgba(255,220,140,0.3)",
  letterSpacing: "0.04em",
};

const elegantDetail: CSSProperties = {
  fontFamily: '"Cormorant Upright", serif',
  fontSize: "15px",
  fontWeight: "500",
  lineHeight: "1.5",
  color: "rgb(80, 48, 18)",
  margin: 0,
  textShadow: "0 1px 0 rgba(255,210,120,0.2)",
  letterSpacing: "0.02em",
};

const elegantVenue: CSSProperties = {
  fontFamily: '"Cormorant Upright", serif',
  fontSize: "13px",
  fontStyle: "italic",
  lineHeight: "1.4",
  color: "rgb(100, 65, 28)",
  margin: 0,
  textShadow: "0 1px 0 rgba(255,210,120,0.2)",
  letterSpacing: "0.02em",
};

function EventCard({ event }: { event: PalaceEventConfig }) {
  return (
    <div
      className="framer-OoRGL framer-yHYP3 framer-jio92k framer-v-jio92k"
      data-framer-name="Event Card - Desktop "
      style={{ height: "100%", width: "100%", willChange: "transform", opacity: "1", transform: "none",zIndex:10 }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%", filter: "drop-shadow(0px 4px 12px rgba(0,0,0,0.7))" }}>
        {/* Board background */}
        <img
          alt=""
          decoding="async"
          src="/images/board.png"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "fill",
            filter: "brightness(0.8) contrast(1.1) saturate(0.9)",
          }}
        />

        {/* Text overlaid on board — centered in the flat panel area */}
        <div
          style={{
            position: "absolute",
            top: "0%",
            left: "12%",
            right: "12%",
            bottom: "12%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            textAlign: "center",
          }}
        >
          <p style={elegantTitle}>{event.name}</p>

          {/* gold divider */}
          <div style={{ width: "55%", height: "1px", background: "rgba(255,210,80,0.55)", margin: "3px 0" }} />

          <p style={elegantDetail}>{event.day}, {event.date}</p>
          <p style={elegantDetail}>{event.time}</p>
          <p style={elegantVenue}>{event.venue}</p>

          <a
            href={event.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: '"Cormorant Upright", serif',
              fontSize: "12px",
              fontWeight: "600",
              color: "rgb(60, 80, 40)",
              textDecoration: "underline",
              textShadow: "none",
              marginTop: "6px",
              letterSpacing: "0.05em",
            }}
          >
            See the route
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PalaceEventCards({ events }: Props) {
  return (
    <>
      {events.map((event) => (
        <div
          key={event.id}
          className="framer-1pcxfo0-container"
          data-framer-name={event.name}
        >
          <EventCard event={event} />
        </div>
      ))}
    </>
  );
}
